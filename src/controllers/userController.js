const express = require('express');
const pool = require('../db');

const {findUserManga} = require('../services/userHelpers')

async function getUser(req, res){
    if (!req.user){
        return res.status(500).json({error: "No user in payload"}) // should always be in payload, else its a server issue
    }
    const logger = req.logger;

    const userid = req.user?.sub ? Number(req.user.sub) : null
    const username = req.user?.username

    if (!userid || !username) {
        logger.warn('Invalid user payload', {
            hasUserObj: !!req.user,
        });
        return res.status(500).json({ error: "No user in payload" });
    }

    if (!Number.isInteger(userid) || typeof username !== 'string'){
        logger.warn('Type validation failed', {
            useridType: typeof userid,
            usernameType: typeof username,
        });
        return res.status(400).json({error: "Userid id or username are not of type int / str"})
    }
    try{
        logger.info('Querying user from DB in get/me/', {userid, username})

        const response = await pool.query(`
            SELECT pfp_url, state, created_at
            FROM users
            WHERE id = $1`, [userid]
        )

        if (response.rowCount === 0 || response.rowCount > 1){
            logger.debug('User not found in database', {userid})
            return res.status(404).json({error: "User not found"})
        }

        const userResponse = response.rows[0]

        return res.json({id: userid, username: username, ...userResponse})

    } catch (error){
        logger.error('getUser database query failed', {
            error: error
        });
        return res.status(500).json({error: "Internal server error"})
    }
}

async function getMyManga(req, res) {
    const userId = Number(req.user?.sub);

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    let client;

    try {
        client = await pool.connect();

        const userMangaRows = await findUserManga(client, userId, userId);

        return res.json(userMangaRows);

    } catch (error) {
        console.error("getMyManga failed:", error);

        return res.status(500).json({
            error: "Failed to retrieve manga collection"
        });

    } finally {
        if (client) {
            client.release();
        }
    }
}

async function postMyManga(req, res){
    const userid = req.user?.sub
    const mangaId = Number(req.params.mangaId)
    const logger = req.logger

    const {
        status = 'PLANNING',
        chapters_read = 0,
        started_date = null,
        completed_date = null,
    } = req.body;

    const chaptersRead = Number(chapters_read)
    const normalizedStatus = typeof status === 'string' ? status.toUpperCase() : ''
    const validStatuses = ['READING', 'COMPLETED', 'PAUSED', 'PLANNING']

    if (!Number.isInteger(mangaId) || mangaId <= 0) {
        return res.status(400).json({ error: 'params.mangaID must be a positive integer' });
    }

    if (!validStatuses.includes(normalizedStatus)) {
        return res.status(400).json({ error: 'status must be READING, COMPLETED, PAUSED, PLANNING' });
    }

    if (!Number.isInteger(chaptersRead) || chaptersRead < 0) {
        return res.status(400).json({ error: 'chapters_read must be an integer >= 0' });
    }

    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (started_date !== null && (typeof started_date !== 'string' || !dateRegex.test(started_date))) {
        return res.status(400).json({ error: 'started_date must be null or YYYY-MM-DD' });
    }
    if (completed_date !== null && (typeof completed_date !== 'string' || !dateRegex.test(completed_date))) {
        return res.status(400).json({ error: 'completed_date must be null or YYYY-MM-DD' });
    }

    const client = await pool.connect();
    try {
        const mangaExists = await client.query(
            `SELECT id FROM manga WHERE id = $1`
            , [mangaId]
        )

        if (mangaExists.rowCount !== 1) {
            return res.status(404).json({ error: 'manga_id does not exist' });
        }

        logger.debug("Inserting rows into user_manga")

        const response = await client.query(`
            INSERT INTO user_manga (user_id, manga_id, status, chapters_read, started_date, completed_date)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id, user_id, manga_id, status, chapters_read, started_date, completed_date, created_at`
            , [userid, mangaId, normalizedStatus, chaptersRead, started_date, completed_date]
        )

        logger.debug("Insert completed")

        return res.status(201).json(response.rows[0]);
    } catch (error) {
        if (error.code === '23505') {
            return res.status(409).json({ error: 'This manga is already in your list' });
        }

        logger.error('postMyManga failed', {
            mangaId,
            error,
        })
        return res.status(500).json({ error: 'Internal server error' });
    } finally {
        await client.release();
    }
}

async function postMyReview(req, res){
    const userid = req.user?.sub
    const {userMangaId} = req.params
    const logger = req.logger

    const {
        rating = null,
        reviewComment = null,
    } = req.body

    const user_manga_id = Number(userMangaId)
    const isRating = rating === null ? null : Number(rating)
    const comment = typeof reviewComment === 'string' ? reviewComment : null
    var userReviewExists = null;

    logger.debug("Starting postMyReview")

    if (!Number.isInteger(user_manga_id) || user_manga_id <= 0){
        return res.status(400).json({error: "user_manga_id must be a positiv integer"})
    }

    if (
    isRating !== null &&
    (
        !Number.isFinite(isRating) ||
        isRating < 1 ||
        isRating > 10 ||
        !Number.isInteger(isRating * 10)
    )
    )    
    {
    return res.status(400).json
    (
        {
        error: "Rating must be between 1 and 10, with at most one decimal place"
        }
    )
    }

    const client = await pool.connect()

    try{
        logger.debug("Checking if manga is in user_manga")
        const isMangaInUserTable = await client.query(`
            SELECT id FROM user_manga
            WHERE id = $1 AND user_id = $2
            `, [user_manga_id, userid]
        )

        if (isMangaInUserTable.rowCount !== 1){
            return res.status(403).json({error: "userMangaId not found in the users current library"})
        }

        logger.debug("Inserting into ratings", {
            user_manga_id
        })

        const response = await client.query
        (`
            INSERT INTO ratings (user_manga_id, rating, comment)
            VALUES ($1, $2, $3)
            ON CONFLICT (user_manga_id)
            DO UPDATE SET
            rating = EXCLUDED.rating,
            comment = COALESCE(EXCLUDED.comment, ratings.comment)
            `, [user_manga_id, isRating, comment]
        )

        return res.status(201).json(response.rows[0])

    } catch (error){
        logger.error("postMyReview Failed", {
            user_manga_id,
            rating,
            comment,
            userReviewExists,
            error: error
        })

        return res.status(500).json({error: "Server error"})

    } finally{
        await client.release()
    }
}


async function updateMyManga(req, res) {
    const userId = Number(req.user?.sub);
    const userMangaId = Number(req.params.userMangaId);
    const { status, chapters_read } = req.body;

    const validStatuses = [
        "READING",
        "COMPLETED",
        "PAUSED",
        "PLANNING"
    ];

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    if (!Number.isInteger(userMangaId) || userMangaId <= 0) {
        return res.status(400).json({
            error: "Invalid user manga ID"
        });
    }

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            error: "Invalid reading status"
        });
    }

    if (
        !Number.isInteger(chapters_read) ||
        chapters_read < 0
    ) {
        return res.status(400).json({
            error: "Chapters read must be a non-negative integer"
        });
    }

    try {
        const result = await pool.query(
            `UPDATE user_manga
             SET status = $1,
                 chapters_read = $2,
                 updated_at = CURRENT_TIMESTAMP
             WHERE id = $3 AND user_id = $4
             RETURNING *`,
            [status, chapters_read, userMangaId, userId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: "Manga not found in your collection"
            });
        }

        return res.json(result.rows[0]);

    } catch (error) {
        req.logger.error("Failed to update manga", {
            error: error.message
        });

        return res.status(500).json({
            error: "Failed to update manga"
        });
    }
}


async function deleteMyManga(req, res) {
    const userId = Number(req.user?.sub);
    const userMangaId = Number(req.params.userMangaId);

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(401).json({ error: "Unauthorized" });
    }

    if (!Number.isInteger(userMangaId) || userMangaId <= 0) {
        return res.status(400).json({
            error: "Invalid user manga ID"
        });
    }

    try {
        const result = await pool.query(
            `DELETE FROM user_manga
             WHERE id = $1 AND user_id = $2
             RETURNING id`,
            [userMangaId, userId]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: "Manga not found in your collection"
            });
        }

        return res.json({
            message: "Manga removed successfully"
        });

    } catch (error) {
        req.logger.error("Failed to remove manga", {
            error: error.message
        });

        return res.status(500).json({
            error: "Failed to remove manga"
        });
    }
}

async function getProfile(req, res) {
    const username = String(req.params.username || '').toLowerCase();
    const viewerId = Number(req.user?.sub);

    try {
        const userResult = await pool.query(`
            SELECT id, username, pfp_url, state, created_at
            FROM users
            WHERE username = $1
        `, [username]);

        if (userResult.rowCount !== 1) {
            return res.status(404).json({ error: 'User not found' });
        }

        const profile = userResult.rows[0];

        // Private profiles are accessible only to their owner.
        if (profile.state === 'PRIVATE' && Number(profile.id) !== viewerId) {
            return res.status(403).json({ error: 'Private profile' });
        }

        const counts = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM follows
                 WHERE following_id = $1)::int AS followers,
                (SELECT COUNT(*) FROM follows
                 WHERE follower_id = $1)::int AS following
        `, [profile.id]);

        return res.json({ ...profile, ...counts.rows[0] });

    } catch (error) {
        req.logger.error('getProfile failed', { username, error });

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function followUser(req, res) {
    const followerId = Number(req.user?.sub);
    const username = String(req.params.username || '').toLowerCase();

    try {
        const target = await pool.query(`
            SELECT id, state
            FROM users
            WHERE username = $1
        `, [username]);

        if (target.rowCount !== 1) {
            return res.status(404).json({ error: 'User not found' });
        }

        const followingId = Number(target.rows[0].id);

        if (followingId === followerId) {
            return res.status(400).json({
                error: 'You cannot follow yourself'
            });
        }

        if (target.rows[0].state === 'PRIVATE') {
            return res.status(403).json({
                error: 'You cannot follow a private profile'
            });
        }

        await pool.query(`
            INSERT INTO follows (follower_id, following_id)
            VALUES ($1, $2)
            ON CONFLICT (follower_id, following_id) DO NOTHING
        `, [followerId, followingId]);

        return res.status(201).json({ message: 'User followed' });

    } catch (error) {
        req.logger.error('followUser failed', { username, error });

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function unfollowUser(req, res) {
    const followerId = Number(req.user?.sub);
    const username = String(req.params.username || '').toLowerCase();

    try {
        const target = await pool.query(`
            SELECT id FROM users WHERE username = $1
        `, [username]);

        if (target.rowCount !== 1) {
            return res.status(404).json({ error: 'User not found' });
        }

        const result = await pool.query(`
            DELETE FROM follows
            WHERE follower_id = $1 AND following_id = $2
        `, [followerId, target.rows[0].id]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: 'You are not following this user'
            });
        }

        return res.json({ message: 'User unfollowed' });

    } catch (error) {
        req.logger.error('unfollowUser failed', { username, error });

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function getFollowers(req, res) {
    const userId = Number(req.user?.sub);

    try {
        const result = await pool.query(`
            SELECT u.id, u.username, u.pfp_url
            FROM follows f
            JOIN users u ON u.id = f.follower_id
            WHERE f.following_id = $1
            ORDER BY u.username
        `, [userId]);

        return res.json(result.rows);

    } catch (error) {
        req.logger.error('getFollowers failed', { userId, error });

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function getFollowing(req, res) {
    const userId = Number(req.user?.sub);

    try {
        const result = await pool.query(`
            SELECT u.id, u.username, u.pfp_url
            FROM follows f
            JOIN users u ON u.id = f.following_id
            WHERE f.follower_id = $1
            ORDER BY u.username
        `, [userId]);

        return res.json(result.rows);

    } catch (error) {
        req.logger.error('getFollowing failed', { userId, error });

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}

async function patchMyReview(req, res) {
    const userId = Number(req.user?.sub);
    const userMangaId = Number(req.params.userMangaId);

    if (!Number.isSafeInteger(userMangaId) || userMangaId <= 0) {
        return res.status(400).json({
            error: 'Invalid user manga ID'
        });
    }

    const { rating, comment, reviewComment } = req.body || {};

    const hasRating = rating !== undefined;
    const hasComment = comment !== undefined || reviewComment !== undefined;

    if (!hasRating && !hasComment) {
        return res.status(400).json({
            error: 'No review fields provided'
        });
    }

    const updates = [];
    const values = [];

    if (hasRating) {
        if (
            rating !== null &&
            (
                typeof rating !== 'number' ||
                !Number.isFinite(rating) ||
                rating < 1 ||
                rating > 10 ||
                !Number.isInteger(rating * 10)
            )
        ) {
            return res.status(400).json({
                error: 'Rating must be between 1 and 10, with at most one decimal place'
            });
        }

        values.push(rating);
        updates.push(`rating = $${values.length}`);
    }

    if (hasComment) {
        const commentValue = comment !== undefined
            ? comment
            : reviewComment;

        if (
            commentValue !== null &&
            (
                typeof commentValue !== 'string' ||
                commentValue.length > 2000
            )
        ) {
            return res.status(400).json({
                error: 'Comment must be null or a string of up to 2000 characters'
            });
        }

        values.push(commentValue);
        updates.push(`comment = $${values.length}`);
    }

    values.push(userMangaId, userId);

    try {
        const result = await pool.query(`
            UPDATE ratings r
            SET ${updates.join(', ')}
            FROM user_manga um
            WHERE r.user_manga_id = um.id
            AND um.id = $${values.length - 1}
            AND um.user_id = $${values.length}
            RETURNING r.id, r.user_manga_id, r.rating, r.comment
        `, values);

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: 'Review not found in your collection'
            });
        }

        return res.json(result.rows[0]);

    } catch (error) {
        req.logger.error('patchMyReview failed', {
            userMangaId,
            userId,
            error: error.message
        });

        return res.status(500).json({
            error: 'Failed to update review'
        });
    }
}

async function deleteMyReview(req, res) {
    const userId = Number(req.user?.sub);
    const userMangaId = Number(req.params.userMangaId);

    if (!Number.isSafeInteger(userMangaId) || userMangaId <= 0) {
        return res.status(400).json({
            error: 'Invalid user manga ID'
        });
    }

    try {
        const result = await pool.query(`
            DELETE FROM ratings r
            USING user_manga um
            WHERE r.user_manga_id = um.id
            AND um.id = $1
            AND um.user_id = $2
            RETURNING r.id
        `, [userMangaId, userId]);

        if (result.rowCount === 0) {
            return res.status(404).json({
                error: 'Review not found in your collection'
            });
        }

        return res.json({
            message: 'Review removed successfully'
        });

    } catch (error) {
        req.logger.error('deleteMyReview failed', {
            userMangaId,
            userId,
            error: error.message
        });

        return res.status(500).json({
            error: 'Failed to remove review'
        });
    }
}

module.exports = {
    getUser,
    getMyManga,
    postMyManga,
    postMyReview,
    updateMyManga,
    deleteMyManga,
    getProfile,
    followUser,
    unfollowUser,
    getFollowers,
    getFollowing,
    patchMyReview,
    deleteMyReview
};
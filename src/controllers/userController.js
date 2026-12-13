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

async function getMyManga(req, res){
    const userid = req.user?.sub ?? null
    const client = await pool.connect()

    try {
        const userMangaRows = await findUserManga(client, userid, userid)
        return res.json(userMangaRows);
    } catch (error) {
        req.logger.error('getMyManga failed', { userid, error });
        return res.status(500).json({error: 'Internal server error'});
    } finally {
        client.release();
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
    const isRating = rating !== null ? Number(rating) : null // Accept number & null. But Number(null) = 0
    const comment = typeof reviewComment === 'string' ? reviewComment : null
    var userReviewExists = null;

    logger.debug("Starting postMyReview")

    if (!Number.isInteger(user_manga_id) || user_manga_id <= 0){
        return res.status(400).json({error: "user_manga_id must be a positiv integer"})
    }

    if (isRating !== null && (!Number.isInteger(isRating) || isRating < 0 || isRating > 10)){
        return res.status(400).json({error: "Rating must be null or an integer between 0-10"})
    }  

    const client = await pool.connect()

    try{
        logger.debug("Checking if rating already exists")
        userReviewExists = await client.query(`
            SELECT id FROM ratings
            WHERE user_manga_id = $1
            `, [user_manga_id]
        )

        if (userReviewExists.rowCount >= 1){
            return res.status(400).json({error: "Review already exist"})
        }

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

        const response = await client.query(`
            INSERT INTO ratings (user_manga_id, rating, comment)
            VALUES ($1, $2, $3)
            RETURNING id, user_manga_id, rating, comment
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

async function patchMyManga(req, res){
    const userid = req.user?.sub
    const mangaId = Number(req.params.mangaId)
    const logger = req.logger
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/

    if (!Number.isInteger(mangaId) || mangaId <= 0){
        return res.status(400).json({error: "mangaId must be a positive integer"})
    }

    const body = req.body ?? {}
    const { status, chapters_read, started_date, completed_date } = body

    const hasStatus = typeof status !== 'undefined'
    const hasChaptersRead = typeof chapters_read !== 'undefined'
    const hasStartedDate = typeof started_date !== 'undefined'
    const hasCompletedDate = typeof completed_date !== 'undefined'

    if (!hasStatus && !hasChaptersRead && !hasStartedDate && !hasCompletedDate){
        return res.status(400).json({error: "No update fields provided"})
    }

    let normalizedStatus = null
    if (hasStatus){
        normalizedStatus = typeof status === 'string' ? status.toUpperCase() : ''

        if (!['READING', 'COMPLETED', 'PAUSED', 'PLANNING'].includes(normalizedStatus)){
            return res.status(400).json({error: "status must be READING, COMPLETED, PAUSED, or PLANNING"})
        }
    }

    let chaptersRead = null
    if (hasChaptersRead){
        chaptersRead = Number(chapters_read)

        if (!Number.isInteger(chaptersRead) || chaptersRead < 0){
            return res.status(400).json({error: "chapters_read must be an integer >= 0"})
        }
    }

    let startedDate = null
    if (hasStartedDate){
        startedDate = started_date

        if (startedDate !== null && (typeof startedDate !== 'string' || !dateRegex.test(startedDate))){
            return res.status(400).json({error: "started_date must be null or YYYY-MM-DD"})
        }
    }

    let completedDate = null
    if (hasCompletedDate){
        completedDate = completed_date

        if (completedDate !== null && (typeof completedDate !== 'string' || !dateRegex.test(completedDate))){
            return res.status(400).json({error: "completed_date must be null or YYYY-MM-DD"})
        }
    }

    const client = await pool.connect()

    try {
        const existingManga = await client.query(`
            SELECT id FROM user_manga
            WHERE user_id = $1 AND manga_id = $2
            `, [userid, mangaId]
        )

        if (existingManga.rowCount !== 1){
            return res.status(404).json({error: "mangaId not found in your library"})
        }

        const params = []
        const values = []
        let paramIndex = 1

        if (hasStatus){
            params.push(`status = $${paramIndex}`)
            values.push(normalizedStatus)
            paramIndex += 1
        }

        if (hasChaptersRead){
            params.push(`chapters_read = $${paramIndex}`)
            values.push(chaptersRead)
            paramIndex += 1
        }

        if (hasStartedDate){
            params.push(`started_date = $${paramIndex}`)
            values.push(startedDate)
            paramIndex += 1
        }

        if (hasCompletedDate){
            params.push(`completed_date = $${paramIndex}`)
            values.push(completedDate)
            paramIndex += 1
        }

        params.push('updated_at = CURRENT_TIMESTAMP')

        const response = await client.query(`
            UPDATE user_manga
            SET ${params.join(', ')}
            WHERE user_id = $${paramIndex} AND manga_id = $${paramIndex + 1}
            RETURNING id, user_id, manga_id, status, chapters_read, started_date, completed_date, created_at, updated_at
            `, [...values, userid, mangaId]
        )

        return res.json(response.rows[0])
    } catch (error){
        logger.error('patchMyManga failed', {
            mangaId,
            userid,
            error,
        })

        return res.status(500).json({error: "Internal server error"})
    } finally {
        await client.release()
    }
}


async function patchMyReview(req, res){
    const userid = req.user?.sub
    const userMangaId = Number(req.params.userMangaId)
    const logger = req.logger

    if (!Number.isInteger(userMangaId) || userMangaId <= 0){
        return res.status(400).json({error: "userMangaId must be a positive integer"})
    }

    const body = req.body ?? {}
    const { rating, comment, reviewComment } = body

    const hasRating = typeof rating !== 'undefined'
    const hasComment = typeof comment !== 'undefined' || typeof reviewComment !== 'undefined'

    if (!hasRating && !hasComment){
        return res.status(400).json({error: "No rating fields provided to update"})
    }

    let ratingValue = null
    if (hasRating){
        ratingValue = rating === null ? null : Number(rating)

        if (ratingValue !== null && (!Number.isInteger(ratingValue) || ratingValue < 0 || ratingValue > 10)){
            return res.status(400).json({error: "Rating must be null or valid integer between 0-10"})
        }
    }

    let commentValue = null
    if (hasComment){
        commentValue = typeof comment !== 'undefined' ? comment : reviewComment // only accept one as value

        if (commentValue !== null && typeof commentValue !== 'string'){
            return res.status(400).json({error: "comment must be null or a string"})
        }
    }

    const client = await pool.connect()

    try {
        const existingReview = await client.query(`
            SELECT r.id
            FROM ratings r
            INNER JOIN user_manga um
            ON um.id = r.user_manga_id
            WHERE r.user_manga_id = $1 AND um.user_id = $2
            `, [userMangaId, userid]
        )

        if (existingReview.rowCount !== 1){
            return res.status(404).json({error: "Rating not found for this manga entry"})
        }

        const setClauses = []
        const values = []
        let paramIndex = 1

        if (hasRating){
            setClauses.push(`rating = $${paramIndex}`)
            values.push(ratingValue)
            paramIndex += 1
        }

        if (hasComment){
            setClauses.push(`comment = $${paramIndex}`)
            values.push(commentValue)
            paramIndex += 1
        }

        const response = await client.query(`
            UPDATE ratings
            SET ${setClauses.join(', ')}
            WHERE user_manga_id = $${paramIndex}
            RETURNING id, user_manga_id, rating, comment
            `, [...values, userMangaId]
        )

        return res.json(response.rows[0])
    } catch (error){
        logger.error('patchMyReview failed', {
            userMangaId,
            userid,
            error,
        })

        return res.status(500).json({error: "Internal server error"})
    } finally {
        await client.release()
    }
}

async function deleteMyManga(req, res){
    const userid = req.user?.sub
    const mangaId = Number(req.params.mangaId)
    const logger = req.logger

    if (!Number.isInteger(mangaId) || mangaId <= 0){
        return res.status(400).json({error: "mangaId must be a positive integer"})
    }

    const client = await pool.connect()

    try {
        const userManga = await client.query(`
            SELECT id FROM user_manga
            WHERE user_id = $1 AND manga_id = $2
            `, [userid, mangaId]
        )

        if (userManga.rowCount !== 1){
            return res.status(404).json({error: "mangaId not found in your library"})
        }

        const response = await client.query(`
            DELETE FROM user_manga
            WHERE user_id = $1 AND manga_id = $2
            RETURNING id, user_id, manga_id, status, chapters_read, started_date, completed_date
            `, [userid, mangaId]
        )

        return res.status(200).json({
            message: "Manga removed from your library",
            deleted: response.rows[0]
        })
    } catch (error){
        logger.error('deleteMyManga failed', {
            mangaId,
            userid,
            error,
        })

        return res.status(500).json({error: "Internal server error"})
    } finally {
        await client.release()
    }
}

async function deleteMyReview(req, res){
    const userid = req.user?.sub
    const userMangaId = Number(req.params.userMangaId)
    const logger = req.logger

    if (!Number.isInteger(userMangaId) || userMangaId <= 0){
        return res.status(400).json({error: "userMangaId must be a positive integer"})
    }

    const client = await pool.connect()

    try {
        const review = await client.query(`
            SELECT r.id
            FROM ratings r
            INNER JOIN user_manga um
            ON um.id = r.user_manga_id
            WHERE r.user_manga_id = $1 AND um.user_id = $2
            `, [userMangaId, userid]
        )

        if (review.rowCount !== 1){
            return res.status(404).json({error: "Rating not found for this manga entry"})
        }

        const response = await client.query(`
            DELETE FROM ratings
            WHERE user_manga_id = $1
            RETURNING id, user_manga_id, rating, comment
            `, [userMangaId]
        )

        return res.status(200).json({
            message: "Rating removed",
            deleted: response.rows[0]
        })
    } catch (error){
        logger.error('deleteMyReview failed', {
            userMangaId,
            userid,
            error,
        })

        return res.status(500).json({error: "Internal server error"})
    } finally {
        await client.release()
    }
}

async function getProfile(req, res){
    const username = String(req.params.username || '').toLowerCase();
    const viewerId = Number(req.user?.sub);

    try {
        const userResult = await pool.query(`
            SELECT id, username, pfp_url, state, created_at
            FROM users WHERE username = $1
        `, [username]);

        if (userResult.rowCount !== 1) return res.status(404).json({error: 'User not found'});
        const profile = userResult.rows[0];

        if (profile.state === 'PRIVATE' && profile.id !== viewerId) {
            const followResult = await pool.query(`
                SELECT 1 FROM follows
                WHERE follower_id = $1 AND following_id = $2
            `, [viewerId, profile.id]);
            if (followResult.rowCount !== 1) return res.status(403).json({error: 'Private profile'});
        }

        const counts = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM follows WHERE following_id = $1)::int AS followers,
                (SELECT COUNT(*) FROM follows WHERE follower_id = $1)::int AS following
        `, [profile.id]);
        return res.json({...profile, ...counts.rows[0]});
    } catch (error) {
        req.logger.error('getProfile failed', {username, error});
        return res.status(500).json({error: 'Internal server error'});
    }
}

async function followUser(req, res){
    const followerId = Number(req.user?.sub);
    const username = String(req.params.username || '').toLowerCase();

    try {
        const target = await pool.query('SELECT id FROM users WHERE username = $1', [username]);
        if (target.rowCount !== 1) return res.status(404).json({error: 'User not found'});
        const followingId = target.rows[0].id;
        if (followingId === followerId) return res.status(400).json({error: 'You cannot follow yourself'});

        await pool.query(`
            INSERT INTO follows (follower_id, following_id)
            VALUES ($1, $2)
            ON CONFLICT (follower_id, following_id) DO NOTHING
        `, [followerId, followingId]);
        return res.status(201).json({message: 'User followed'});
    } catch (error) {
        req.logger.error('followUser failed', {username, error});
        return res.status(500).json({error: 'Internal server error'});
    }
}

async function unfollowUser(req, res){
    const followerId = Number(req.user?.sub);
    const username = String(req.params.username || '').toLowerCase();

    try {
        const target = await pool.query('SELECT id FROM users WHERE username = $1', [username]);
        if (target.rowCount !== 1) return res.status(404).json({error: 'User not found'});

        const result = await pool.query(`
            DELETE FROM follows
            WHERE follower_id = $1 AND following_id = $2
        `, [followerId, target.rows[0].id]);
        if (result.rowCount === 0) return res.status(404).json({error: 'You are not following this user'});
        return res.json({message: 'User unfollowed'});
    } catch (error) {
        req.logger.error('unfollowUser failed', {username, error});
        return res.status(500).json({error: 'Internal server error'});
    }
}

async function getFollowers(req, res){
    const userid = Number(req.user?.sub);
    try {
        const result = await pool.query(`
            SELECT u.id, u.username, u.pfp_url
            FROM follows f JOIN users u ON u.id = f.follower_id
            WHERE f.following_id = $1 ORDER BY u.username
        `, [userid]);
        return res.json(result.rows);
    } catch (error) {
        req.logger.error('getFollowers failed', {userid, error});
        return res.status(500).json({error: 'Internal server error'});
    }
}

async function getFollowing(req, res){
    const userid = Number(req.user?.sub);
    try {
        const result = await pool.query(`
            SELECT u.id, u.username, u.pfp_url
            FROM follows f JOIN users u ON u.id = f.following_id
            WHERE f.follower_id = $1 ORDER BY u.username
        `, [userid]);
        return res.json(result.rows);
    } catch (error) {
        req.logger.error('getFollowing failed', {userid, error});
        return res.status(500).json({error: 'Internal server error'});
    }
}

module.exports = {
    getUser,
    getMyManga,
    postMyManga,
    postMyReview,
    patchMyManga,
    patchMyReview,
    deleteMyManga,
    deleteMyReview,
    getProfile,
    followUser,
    unfollowUser,
    getFollowers,
    getFollowing
}
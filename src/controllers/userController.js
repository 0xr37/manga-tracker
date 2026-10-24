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
    const isRating = rating !== null ? Number(rating) : null // Accept number & null. But Number(null) = 0
    const comment = typeof reviewComment === 'string' ? reviewComment : null
    var userReviewExists = null;

    logger.debug("Starting postMyReview")

    if (!Number.isInteger(user_manga_id) || user_manga_id <= 0){
        return res.status(400).json({error: "user_manga_id must be a positiv integer"})
    }

    // 
    if (isRating !== null && (isNaN(isRating) || isRating < 0 || isRating > 10)){
        return res.status(400).json({error: "Rating must be null or valid integer between 0-10"})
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
            `, [user_manga_id, rating, comment]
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

module.exports = {
    getUser,
    getMyManga,
    postMyManga,
    postMyReview,
    updateMyManga,
    deleteMyManga
}
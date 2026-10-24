
const { Pool } = require('pg');
const pool = require('../db')
const logger = require('../logger');
const { query } = require('winston');

/**
 * 
 * @param {Pool} client 
 * @param {int} queryID
 * @param {int} userID 
 */
async function findUserManga(client, queryID, userID) {
    const childLogger = logger.child({
        userID,
        queryID,
    });

    try {
        childLogger.info("Querying for userManga");

        const response = await client.query(`
            SELECT
                um.id AS user_manga_id,
                um.user_id,
                um.manga_id,
                um.status,
                um.chapters_read,
                um.started_date,
                um.completed_date,
                um.created_at,
                m.title,
                m.cover_image_url,
                m.total_chapters,
                m.type,
                r.id AS rating_id,
                r.rating,
                r.comment
            FROM user_manga um
            JOIN manga m ON um.manga_id = m.id
            LEFT JOIN ratings r ON um.id = r.user_manga_id
            WHERE um.user_id = $1
            ORDER BY um.created_at DESC
        `, [userID]);

        if (response.rowCount === 0) {
            childLogger.debug("No manga found in user's library");
            return [];
        }

        const userMangaRows = response.rows;

        childLogger.debug("Returning userManga rows", {
            rowCount: response.rowCount
        });

        return userMangaRows;

    } catch (error) {
        childLogger.error("getUserManga failed", {
            error: error.message,
            stack: error.stack,
        });

        throw error;
    }
}

module.exports = {
    findUserManga,
}
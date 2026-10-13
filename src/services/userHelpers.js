
const { Pool } = require('pg');
const pool = require('../db')
const logger = require('../logger');

/**
 * 
 * @param {Pool} client 
 * @param {int} queryID
 * @param {int} userID 
 */
async function findUserManga(client, queryID, userID){
    const childLogger = logger.child({
        userID,
        queryID: id
    })

    try{

        childLogger.info("Querying for userManga")

        const response = await client.query(`
            SELECT um.id, um.user_id, um.manga_id, um.status, um.chapters_read, 
            um.started_date, um.completed_date, um.created_at,
            r.id, r.rating, r.comment
            FROM user_manga um
            LEFT JOIN ratings r
            ON um.id = r.user_manga_id
            WHERE um.id = $1`, [id]
        )

        if (!(response.rowCount >= 1)){
            childLogger.debug("getUserManga response.Rowcount = 0")
            return null;
        }

        const userMangaRows = response.rows

        childLogger.debug("Returning getUserManga rows:", {rowCount: response.rowCount})
        return userMangaRows;
    } catch (error){
        childLogger.error("gtUserManga failed", {
            error: error
        })

    }
}


module.exports = {
    findUserManga,
}
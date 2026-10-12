const express = require('express');
const pool = require('../db');
const logger = require('../logger');

async function getUser(req, res){
    if (!req.user){
        return res.status(500).json({error: "No user in payload"}) // should always be in payload, else its a server issue
    }

    const userid = req.user?.sub ? Number(req.user.sub) : null
    const username = req.user?.username

    if (!userid || !username) {
        logger.warn('Invalid user payload', {
            userid,
            username,
            hasUserObj: !!req.user,
        });
        return res.status(500).json({ error: "No user in payload" });
    }

    if (!Number.isInteger(userid) || typeof username !== 'string'){
        logger.warn('Type validation failed', {
            userid,
            username,
            useridType: typeof userid,
            usernameType: typeof username,
        });
        return res.status(400).json({error: "Userid id or username are not of type int / str"})
    }
    try{
        logger.debug('Querying DB', {userid})

        const response = await pool.query(`
            SELECT pfp_url, state, created_at
            FROM users
            WHERE id = $1`, [userid]
        )

        if (response.rowCount === 0 || response.rowCount > 1){
            return res.status(404).json({error: "User not found"})
        }

        const userResponse = response.rows[0]

        return res.json({id: userid, username: username, ...userResponse})

    } catch (error){
        throw new Error("getUser failed")
    }
}



module.exports = {
    getUser,
}
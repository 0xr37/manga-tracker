const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const pool = require('../db');

const ACCESS_TOKEN_TTL = process.env.ACCESS_TOKEN_TTL;
const REFRESH_TOKEN_TTL = process.env.REFRESH_TOKEN_TTL;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

function createRefreshToken(user){
    return jwt.sign(
        {
            sub: String(user.id),
            username: user.username,
            type: 'refresh'
        },
        JWT_REFRESH_SECRET,
        {
            expiresIn: REFRESH_TOKEN_TTL
        }
    )
}

function createAccessToken(user){
    return jwt.sign(
        {
            sub: String(user.id),
            username: user.username,
            type: 'access'
        },
        JWT_ACCESS_SECRET,
        {
            expiresIn: ACCESS_TOKEN_TTL
        }
    )
}

async function insertRefreshToken(userId, token){
    const client = await pool.connect();
    const tokenHash = await bcrypt.hash(token, 10);

    try {
        await client.query(`
            INSERT INTO refreshTokens (user_id, token_hash, expires_at)
            VALUES ($1, $2, NOW() + INTERVAL '7 days')
        `, [userId, tokenHash]);
    } finally {
        client.release();
    }
}

async function revokeRefreshToken(userId, token){
    const client = await pool.connect();

    try {
        if (!token) {
            await client.query(`
                DELETE FROM refreshTokens
                WHERE user_id = $1
            `, [userId]);
            return;
        }

        const response = await client.query(`
            SELECT id, token_hash
            FROM refreshTokens
            WHERE user_id = $1
        `, [userId]);

        const matchingIds = [];

        for (const row of response.rows) {
            const matches = await bcrypt.compare(token, row.token_hash);

            if (matches) {
                matchingIds.push(row.id);
            }
        }

        if (matchingIds.length > 0) {
            await client.query(`
                DELETE FROM refreshTokens
                WHERE id = ANY($1)
            `, [matchingIds]);
        }
    } finally {
        client.release();
    }
}

async function getRefreshToken(userId, token) {
    const client = await pool.connect();

    try {
        const response = await client.query(`
            SELECT token_hash
            FROM refreshTokens
            WHERE user_id = $1
            AND expires_at > NOW()
            ORDER BY created_at DESC
        `, [userId]);

        if (response.rowCount === 0) {
            return false;
        }

        // Check token against all valid tokens (returns true if any match)
        for (const row of response.rows) {
            const isValid = await bcrypt.compare(token, row.token_hash);
            if (isValid) {
                return true;
            }
        }

        return false;
    } finally {
        client.release();
    }
}


module.exports = {
    createAccessToken,
    createRefreshToken,
    insertRefreshToken,
    getRefreshToken,
    revokeRefreshToken
};
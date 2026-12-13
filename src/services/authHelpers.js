const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { randomUUID, createHash } = require('crypto');
require('dotenv').config();

const pool = require('../db');

const ACCESS_TOKEN_TTL = process.env.ACCESS_TOKEN_TTL || '15m';
const REFRESH_TOKEN_TTL = process.env.REFRESH_TOKEN_TTL || '7d';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

function digestToken(token) {
    return createHash('sha256').update(token).digest('hex');
}

function createRefreshToken(user){
    return jwt.sign(
        {
            sub: Number(user.id),
            username: user.username,
            type: 'refresh',
            // Give each refresh token a unique ID for safer token management
            jti: randomUUID(),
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
            sub: Number(user.id),
            username: user.username,
            type: 'access'
        },
        JWT_ACCESS_SECRET,
        {
            expiresIn: ACCESS_TOKEN_TTL
        }
    )
}

async function insertRefreshToken(userId, token, client = null){
    // Reuse the registration transaction client; otherwise manage and release our own client
    const dbClient = client || await pool.connect();
    const ownsClient = !client;
    const tokenHash = await bcrypt.hash(digestToken(token), 10);

    try {
        await dbClient.query(`
            INSERT INTO refreshTokens (user_id, token_hash, expires_at)
            VALUES ($1, $2, NOW() + INTERVAL '7 days')
        `, [userId, tokenHash]);
    } finally {
        if (ownsClient) dbClient.release();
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
            const matches = await bcrypt.compare(digestToken(token), row.token_hash);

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
            const isValid = await bcrypt.compare(digestToken(token), row.token_hash);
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
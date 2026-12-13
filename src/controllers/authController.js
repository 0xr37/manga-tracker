const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../db');
const { validateUsername, validatePassword } = require('../validation');

const {
    createRefreshToken,
    createAccessToken,
    insertRefreshToken,
    revokeRefreshToken,
    getRefreshToken
} = require('../services/authHelpers');

const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

function cookieOptions(maxAge, path) {
    return {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        path,
        maxAge,
    };
}

function setAuthCookies(res, accessToken, refreshToken){
    // Use JWT cookie paths correctly: refresh only on auth routes, access on the whole API.
    res.cookie('accessToken', accessToken, cookieOptions(15 * 60 * 1000, '/'));
    res.cookie('refreshToken', refreshToken, cookieOptions(7 * 24 * 60 * 60 * 1000, '/auth'));
}

async function authRegister(req, res) {
    const {username, password, state = 'PUBLIC'} = req.body;

    if (!validateUsername(username) || !validatePassword(password)) {
        return res.status(400).json({error: 'Username must be 3-30 letters, numbers or underscores; password must be 8-72 bytes'});
    }

    if (typeof username !== 'string') {
        return res.status(400).json({error: 'Username must be a string'});
    }

    if (state !== "PUBLIC" && state !== "PRIVATE"){
        return res.status(400).json({error: "State must be either PUBLIC or PRIVATE"})
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const passwordHash = await bcrypt.hash(password, 10);

        const userResult = await client.query(`
            INSERT INTO users (username, password_hash, state)
            VALUES ($1, $2, $3)
            ON CONFLICT(username) DO NOTHING
            RETURNING id, username
        `, [username.toLowerCase(), passwordHash, state]);

        if (userResult.rowCount === 0) {
            await client.query('ROLLBACK');
            return res.status(409).json({error: 'Username already exists'});
        }
        
        const user = userResult.rows[0];
        const accessToken = createAccessToken(user);
        const refreshToken = createRefreshToken(user);

        await insertRefreshToken(user.id, refreshToken, client);
        
        await client.query('COMMIT')

        setAuthCookies(res, accessToken, refreshToken);

        return res.status(201).json({message: 'User registered successfully'});
    } catch (error) {
        await client.query('ROLLBACK')
        return res.status(500).json({error: 'Registration failed'});
    } finally {
        client.release();
    }
}

async function authLogin(req, res) {
    const {username, password} = req.body;

    if (!validateUsername(username) || !validatePassword(password)){
        // Keep login validation simple and avoid looking up malformed usernames.
        return res.status(400).json({error: 'Invalid username or password format'});
    }

    const client = await pool.connect();

    try {
        const response = await client.query(`
            SELECT id, username, password_hash
            FROM users
            WHERE username = $1
            `, [username.toLowerCase()]
        )

        if (response.rowCount === 0 || response.rowCount > 1){
            return res.status(401).json({error: 'Invalid credentials'})
        }

        const result = response.rows[0] // user credentials

        if (!result || !(await bcrypt.compare(password, result.password_hash))){
            return res.status(401).json({error: 'Invalid username or password'})
        }

        const accessToken = createAccessToken(result);
        const refreshToken = createRefreshToken(result);

        await insertRefreshToken(result.id, refreshToken);
        setAuthCookies(res, accessToken, refreshToken);

        return res.status(200).json({message: 'Login successful'});
    } catch (error) {
        return res.status(500).json({error: 'Login failed'});
    } finally {
        client.release();
    }
}

async function authRefresh(req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({error: 'Refresh token is missing'});
    }

    try {
        const decodedUser = jwt.verify(refreshToken, JWT_REFRESH_SECRET);

        if (decodedUser.type !== 'refresh') {
            return res.status(401).json({error: 'Invalid refresh token'});
        }

        const isValidRefreshToken = await getRefreshToken(decodedUser.sub, refreshToken);

        if (!isValidRefreshToken) {
            return res.status(401).json({error: 'Invalid or expired refresh token'});
        }

        const accessToken = createAccessToken({id: decodedUser.sub, username: decodedUser.username});
        // Renew the access cookie with the same security and path settings as login/register.
        res.cookie('accessToken', accessToken, cookieOptions(15 * 60 * 1000, '/'));

        return res.status(200).json({message: 'Access token refreshed'});
    } catch (error) {
        return res.status(401).json({error: 'Invalid or expired refresh token'});
    }
}

async function authLogout(req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (refreshToken) {
        try {
            const decodedUser = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
            await revokeRefreshToken(decodedUser.sub, refreshToken);
        } catch (error) {
            // ignore invalid token and clear client cookies
        }
    }

    res.clearCookie('accessToken', { path: '/' });
    res.clearCookie('refreshToken', { path: '/auth' });

    return res.status(200).json({message: 'Logged out'});
}

module.exports = {
    authRegister,
    authLogin,
    authRefresh,
    authLogout
};
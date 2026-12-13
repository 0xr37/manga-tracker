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
        maxAge
    };
}

function setAuthCookies(res, accessToken, refreshToken) {
    res.cookie(
        'accessToken',
        accessToken,
        cookieOptions(15 * 60 * 1000, '/')
    );

    res.cookie(
        'refreshToken',
        refreshToken,
        cookieOptions(7 * 24 * 60 * 60 * 1000, '/auth')
    );
}

async function authRegister(req, res) {
    const { username, password, state = 'PUBLIC' } = req.body || {};

    if (!validateUsername(username) || !validatePassword(password)) {
        return res.status(400).json({
            error: 'Username must be 3-30 letters, numbers or underscores; password must be 8-72 bytes'
        });
    }

    if (state !== 'PUBLIC' && state !== 'PRIVATE') {
        return res.status(400).json({
            error: 'State must be either PUBLIC or PRIVATE'
        });
    }

    let client;
    let transactionStarted = false;

    try {
        const passwordHash = await bcrypt.hash(password, 10);

        client = await pool.connect();

        await client.query('BEGIN');
        transactionStarted = true;

        const userResult = await client.query(`
            INSERT INTO users (username, password_hash, state)
            VALUES ($1, $2, $3)
            ON CONFLICT(username) DO NOTHING
            RETURNING id, username
        `, [username.toLowerCase(), passwordHash, state]);

        if (userResult.rowCount === 0) {
            await client.query('ROLLBACK');
            transactionStarted = false;

            return res.status(409).json({
                error: 'Username already exists'
            });
        }

        const user = userResult.rows[0];

        const accessToken = createAccessToken(user);
        const refreshToken = createRefreshToken(user);

        await insertRefreshToken(user.id, refreshToken, client);

        await client.query('COMMIT');
        transactionStarted = false;

        setAuthCookies(res, accessToken, refreshToken);

        return res.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {
        if (client && transactionStarted) {
            try {
                await client.query('ROLLBACK');
            } catch (rollbackError) {
                console.error('Registration rollback failed');
            }
        }

        return res.status(500).json({
            error: 'Registration failed'
        });

    } finally {
        if (client) client.release();
    }
}

async function authLogin(req, res) {
    const { username, password } = req.body || {};

    if (!validateUsername(username) || !validatePassword(password)) {
        return res.status(400).json({
            error: 'Invalid username or password format'
        });
    }

    try {
        const response = await pool.query(`
            SELECT id, username, password_hash
            FROM users
            WHERE username = $1
        `, [username.toLowerCase()]);

        if (response.rowCount !== 1) {
            return res.status(401).json({
                error: 'Invalid username or password'
            });
        }

        const user = response.rows[0];

        if (!(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({
                error: 'Invalid username or password'
            });
        }

        const accessToken = createAccessToken(user);
        const refreshToken = createRefreshToken(user);

        await insertRefreshToken(user.id, refreshToken);

        setAuthCookies(res, accessToken, refreshToken);

        return res.status(200).json({
            message: 'Login successful'
        });

    } catch (error) {
        return res.status(500).json({
            error: 'Login failed'
        });
    }
}

async function authRefresh(req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            error: 'Refresh token is missing'
        });
    }

    let decodedUser;

    try {
        decodedUser = jwt.verify(refreshToken, JWT_REFRESH_SECRET);

        if (decodedUser.type !== 'refresh') {
            return res.status(401).json({
                error: 'Invalid refresh token'
            });
        }

    } catch (error) {
        return res.status(401).json({
            error: 'Invalid or expired refresh token'
        });
    }

    try {
        const isValidRefreshToken = await getRefreshToken(
            decodedUser.sub,
            refreshToken
        );

        if (!isValidRefreshToken) {
            return res.status(401).json({
                error: 'Invalid or expired refresh token'
            });
        }

        const accessToken = createAccessToken({
            id: decodedUser.sub,
            username: decodedUser.username
        });

        res.cookie(
            'accessToken',
            accessToken,
            cookieOptions(15 * 60 * 1000, '/')
        );

        return res.status(200).json({
            message: 'Access token refreshed'
        });

    } catch (error) {
        return res.status(500).json({
            error: 'Token refresh failed'
        });
    }
}

async function authLogout(req, res) {
    const refreshToken = req.cookies.refreshToken;

    let revocationFailed = false;

    if (refreshToken) {
        let decodedUser;

        try {
            decodedUser = jwt.verify(refreshToken, JWT_REFRESH_SECRET);
        } catch (error) {
            // Invalid or expired tokens do not require revocation.
        }

        if (decodedUser && decodedUser.type === 'refresh') {
            try {
                await revokeRefreshToken(decodedUser.sub, refreshToken);
            } catch (error) {
                revocationFailed = true;
            }
        }
    }

    const accessOptions = cookieOptions(0, '/');
    const refreshOptions = cookieOptions(0, '/auth');

    delete accessOptions.maxAge;
    delete refreshOptions.maxAge;

    res.clearCookie('accessToken', accessOptions);
    res.clearCookie('refreshToken', refreshOptions);

    // Remove legacy refresh cookies created before the merge.
    res.clearCookie('refreshToken', { path: '/' });

    if (revocationFailed) {
        return res.status(500).json({
            error: 'Session revocation failed'
        });
    }

    return res.status(200).json({
        message: 'Logged out'
    });
}

function authMe(req, res) {
    return res.status(200).json({
        id: req.user.sub,
        username: req.user.username
    });
}

module.exports = {
    authRegister,
    authLogin,
    authRefresh,
    authLogout,
    authMe
};
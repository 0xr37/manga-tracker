const jwt = require('jsonwebtoken');
require('dotenv').config();

const { getRefreshToken } = require('../services/authHelpers');

const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const JWT_ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;

function verifyAccessToken(req, res, next){
    const accessToken = req.cookies.accessToken

    if (!accessToken){
        return res.status(401).json({error: 'Access token is missing'})
    }

    try{
        const decodedUser = jwt.verify(accessToken, JWT_ACCESS_SECRET);

        if (decodedUser.type !== 'access'){
            return res.status(401).json({error: 'Invalid access token'});
        }

        req.user = decodedUser;
        return next();
    } catch (error){
        return res.status(401).json({error: 'Invalid or expired access token'})
    }
}

async function verifyRefreshToken(req, rest, next){
    const refreshToken = req.cookies.refreshToken

    if (!refreshToken){
        return res.status(401).json({error: 'Refresh token is missing'})
    }

    try {
        const decodedUser = jwt.verify(refreshToken, JWT_REFRESH_SECRET)

        if (decodedUser.type !== 'refresh'){
            return res.status(401).json({error: 'Invalid refresh token'});
        }

        const isValidRefreshToken = await getRefreshToken(decodedUser.sub, refreshToken);

        if (!isValidRefreshToken) {
            return res.status(401).json({error: 'Invalid or expired refresh token'});
        }

        req.user = decodedUser;
        return next();
    } catch (error) {
        return res.status(401).json({error: 'Invalid or expired refresh token'})
    }
}

module.exports = {
    verifyAccessToken,
    verifyRefreshToken
};
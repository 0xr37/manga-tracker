const express = require('express');
const { verifyAccessToken, verifyRefreshToken } = require('../middleware/authentication');
const { authRegister, authLogin, authRefresh, authLogout, authMe } = require('../controllers/authController');

const router = express.Router();

router.get('/me', verifyAccessToken, authMe);
router.post('/register', authRegister);
router.post('/login', authLogin);
router.post('/refresh', verifyRefreshToken, authRefresh);
router.post('/logout', authLogout);

module.exports = router;

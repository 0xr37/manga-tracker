const express = require('express');
const { verifyRefreshToken } = require('../middleware/authentication');
const { authRegister, authLogin, authRefresh, authLogout } = require('../controllers/authController');

const router = express.Router();

router.post('/register', authRegister);
router.post('/login', authLogin);
router.post('/refresh', verifyRefreshToken, authRefresh);
router.post('/logout', authLogout);

module.exports = router;

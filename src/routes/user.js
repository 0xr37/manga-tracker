const express = require('express');

const {verifyAccessToken} = require('../middleware/authentication')
const {getUser} = require('../controllers/userController')

const router = express.Router()

// for testing
router.use((req, res, next) => {
    req.user = {
        sub: '1',
        username: 'testuser'
    }

    next()
})

router.get('/', getUser)
// router.get('/', verifyAccessToken, getUser)

module.exports = router;
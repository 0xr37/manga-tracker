const express = require('express');

const {verifyAccessToken} = require('../middleware/authentication')
const {getUser, getMyManga, postMyManga} = require('../controllers/userController')

const router = express.Router()

// for testing
router.use((req, res, next) => {
    req.user = {
        sub: '1',
        username: 'testuser'
    }

    next()
})

// router.get('/', verifyAccessToken, getUser)
router.get('/', getUser)
router.get('/myManga', getMyManga)
router.post('/myManga', postMyManga)

module.exports = router;
const express = require('express');

const {verifyAccessToken} = require('../middleware/authentication')
const {getUser, getMyManga, postMyManga, postMyReview} = require('../controllers/userController')
const logger = require('../logger');
const { verify } = require('jsonwebtoken');

const router = express.Router()

// for testing
router.use((req, res, next) => {
    req.user = {
        sub: 1,
        username: 'testuser'
    }

    next()
})

router.use((req, res, next) => {
    req.logger = req.logger.child({
        userid: req.user?.sub,
        username: req.user?.username,
    })

    next()
})

//router.use(verifyAccessToken)

router.get('/', getUser)
router.get('/myManga', getMyManga)
router.post('/myManga/:mangaId', postMyManga)
router.post('/myManga/:userMangaId/rating', postMyReview)

module.exports = router;
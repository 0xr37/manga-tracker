const express = require('express');

const {verifyAccessToken} = require('../middleware/authentication')
const {getUser, getMyManga, postMyManga, postMyReview, updateMyManga, deleteMyManga} = require('../controllers/userController')
const logger = require('../logger');
const { verify } = require('jsonwebtoken');

const router = express.Router()

router.use(verifyAccessToken);


router.use((req, res, next) => {
    req.logger = req.logger.child({
        userid: req.user?.sub,
        username: req.user?.username,
    })

    next()
})



router.get('/', getUser)
router.get('/myManga', getMyManga)
router.post('/myManga/:mangaId', postMyManga)
router.patch('/myManga/:userMangaId', updateMyManga)
router.delete('/myManga/:userMangaId', deleteMyManga)
router.post('/myManga/:userMangaId/rating', postMyReview)

module.exports = router;
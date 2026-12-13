const express = require('express');

const { verifyAccessToken } = require('../middleware/authentication');

const {
    getUser,
    getMyManga,
    postMyManga,
    postMyReview,
    updateMyManga,
    deleteMyManga,
    patchMyReview,
    deleteMyReview,
    getProfile,
    followUser,
    unfollowUser,
    getFollowers,
    getFollowing
} = require('../controllers/userController');

const router = express.Router();

// All personal and social endpoints require authentication.
router.use(verifyAccessToken);

router.use((req, res, next) => {
    req.logger = req.logger.child({
        userid: req.user?.sub,
        username: req.user?.username
    });

    next();
});

// User profile
router.get('/', getUser);
router.get('/profile/:username', getProfile);

// Social functionality
router.get('/followers', getFollowers);
router.get('/following', getFollowing);
router.post('/follow/:username', followUser);
router.delete('/follow/:username', unfollowUser);

// Personal manga collection
router.get('/myManga', getMyManga);
router.post('/myManga/:mangaId', postMyManga);
router.patch('/myManga/:userMangaId', updateMyManga);
router.delete('/myManga/:userMangaId', deleteMyManga);

// Ratings and reviews
router.post('/myManga/:userMangaId/rating', postMyReview);
router.patch('/myManga/:userMangaId/rating', patchMyReview);
router.delete('/myManga/:userMangaId/rating', deleteMyReview);

module.exports = router;
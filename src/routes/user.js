const express = require('express');

const { verifyAccessToken } = require('../middleware/authentication');
const {
    getUser, getMyManga, postMyManga, postMyReview,
    patchMyManga, patchMyReview, deleteMyManga, deleteMyReview,
    getProfile, followUser, unfollowUser, getFollowers, getFollowing
} = require('../controllers/userController');

const router = express.Router();

// All /me routes require a valid access cookie instead of the old test-user stub.
router.use(verifyAccessToken);

router.use((req, res, next) => {
    req.logger = req.logger.child({ userid: req.user?.sub, username: req.user?.username });
    next();
});

router.get('/', getUser);
router.get('/profile/:username', getProfile);
router.get('/followers', getFollowers);
router.get('/following', getFollowing);
router.post('/follow/:username', followUser);
router.delete('/follow/:username', unfollowUser);
router.get('/myManga', getMyManga);
router.post('/myManga/:mangaId', postMyManga);
router.patch('/myManga/:mangaId', patchMyManga);
router.delete('/myManga/:mangaId', deleteMyManga);
router.post('/myManga/:userMangaId/rating', postMyReview);
router.patch('/myManga/:userMangaId/rating', patchMyReview);
router.delete('/myManga/:userMangaId/rating', deleteMyReview);

module.exports = router;
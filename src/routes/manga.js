const express = require('express');
const {getPopular, getManga, getMangas, getGenres} = require('../controllers/mangaController.js');

const router = express.Router();

router.use('/top', getPopular);
router.get('/genres', getGenres);
router.use('/:id', getManga);
router.use('/', getMangas);


module.exports = router;

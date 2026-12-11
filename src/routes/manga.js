const express = require('express');

const {
    getPopular,
    getManga,
    getMangas,
    getGenres,
    searchManga
} = require('../controllers/mangaController.js');

const router = express.Router();

// Retrieve popular manga
router.get('/top', getPopular);

// Retrieve available genres
router.get('/genres', getGenres);

// Search the external manga catalogue
router.get('/search', searchManga);

// Retrieve an individual manga
router.get('/:id', getManga);

// Retrieve all locally stored manga
router.get('/', getMangas);

module.exports = router;
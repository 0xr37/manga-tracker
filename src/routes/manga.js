const express = require('express');
const {getPopular, getManga, getMangas, searchManga} = require('../controllers/mangaController.js');
const {validateParams} = require('../middleware/paramValidation.js')

const router = express.Router();

router.use('/top', getPopular);
router.use('/search', validateParams, searchManga)
router.use('/:id', getManga);
router.use('/', getMangas);


module.exports = router;

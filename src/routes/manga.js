const express = require('express');
const {getPopular, getManga, getMangas} = require('../controllers/mangaController.js');

const router = express.Router();

router.use('/top', getPopular);
router.use('/:id', getManga);
router.use('/', getMangas);


module.exports = router;

const express = require('express');
const {getPopular, getManga} = require('../controllers/mangaController.js');

const router = express.Router();

router.use('/top', getPopular);
router.use('/:id', getManga);


module.exports = router;

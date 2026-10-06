const express = require('express');
const {getPopular} = require('../controllers/mangaController.js');

const router = express.Router();

router.use('/top', getPopular);

module.exports = router;

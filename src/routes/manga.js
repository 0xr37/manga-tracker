const express = require('express');
const {getManga} = require('../controllers/mangaController.js');

const router = express.router();

router.use('/', getManga);


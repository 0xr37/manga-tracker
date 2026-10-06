const express = require('express');

exports.logRequest = async (req, res, next) => {
    console.log(`${req.method} request to ${req.path}`);
    next();
};
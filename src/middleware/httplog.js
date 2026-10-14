const express = require('express');
const logger = require('../logger')

exports.logRequest = async (req, res, next) => {
    req.logger = logger.child({
        method: req.method,
        endpoint: req.path,
        params: req.params // always defined in req
    })

    req.logger.info(`${req.method} request to ${req.path}`)
    next();
};
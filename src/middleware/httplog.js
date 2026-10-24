const logger = require('../logger');

exports.logRequest = (req, res, next) => {
    req.logger = logger.child({
        method: req.method,
        path: req.path
    });

    req.logger.info('Incoming request');

    next();
};
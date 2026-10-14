const winston = require('winston');
const { combine, timestamp, json, errors} = winston.format;
require('dotenv').config();

const logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'debug',
    format: combine(timestamp(), errors({stack: true}), json()),
    transports: [new winston.transports.Console()],
    exceptionHandlers: [new winston.transports.Console()],
    defaultMeta: {source: 'backend'}
})

module.exports = logger;
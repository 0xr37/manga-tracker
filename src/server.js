const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const { rateLimit } = require('express-rate-limit');

const PORT = process.env.PORT || 3000;

const { logRequest } = require('./middleware/httplog.js');
const mangaRouter = require('./routes/manga.js');
const authRouter = require('./routes/auth.js');
const userRouter = require('./routes/user.js');

const app = express();

// Avoid exposing unnecessary framework information.
app.disable('x-powered-by');

// Limit incoming request body sizes.
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({
    extended: true,
    limit: '100kb'
}));

app.use(cookieParser());
app.use(logRequest);

// API rate limiting
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many requests. Please try again later.' }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: { error: 'Too many authentication attempts.' }
});

app.use('/manga', apiLimiter);
app.use('/auth', apiLimiter);
app.use('/me', apiLimiter);

app.use('/auth/login', authLimiter);
app.use('/auth/register', authLimiter);

// REST API routes
app.use('/manga', mangaRouter);
app.use('/auth', authRouter);
app.use('/me', userRouter);

// Serve the frontend.
app.use(express.static(path.join(__dirname, '../public')));

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok'
    });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});

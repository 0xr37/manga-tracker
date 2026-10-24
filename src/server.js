const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const PORT = process.env.PORT || 3000;

const { logRequest } = require('./middleware/httplog.js');
const mangaRouter = require('./routes/manga.js');
const authRouter = require('./routes/auth.js');
const userRouter = require('./routes/user.js');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(logRequest);

app.use('/manga', mangaRouter);
app.use('/auth', authRouter);
app.use('/me', userRouter);

app.use(express.static(path.join(__dirname, '../public')));

app.get('/health', (req, res) => {
    res.json({
        status: "ok"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
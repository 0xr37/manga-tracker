const express = require('express');
const path = require('path');

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, '../public')));

app.get('/health', (req, res) => {
    res.json({
        status: "ok"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server runing on port ${PORT}`)
});
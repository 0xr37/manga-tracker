const express = require('express');
const {logRequest} = require('./middleware/httplog.js');
const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json())
app.use(express.urlencoded({extended: true}));
app.use(logRequest);

app.get('/', (req, res) => {
    res.json({
        message: "Manga-tracker"
    });
})

app.get('/health', (req, res) => {
    res.json({
        status:"ok"
    });
})

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server runing on port ${PORT}`)
});
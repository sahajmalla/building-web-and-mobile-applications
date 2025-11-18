const express = require('express');
const app = express();
const PORT = 8081;

const usersData = require('../vanilla/user/users.json');

// const allowedOrigins = ['http://localhost:8080', 'http://127.0.0.1:8080'];


app.use((req, res, next) => {
    // if (allowedOrigins.includes(req.headers.origin)) {
    //     res.setHeader('Access-Control-Allow-Origin', req.headers.origin);
    // }
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});


app.get('/', (req, res) => {
    res.send('HelloWorld');
});

app.get('/users', (req, res) => {
    res.json(usersData);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});


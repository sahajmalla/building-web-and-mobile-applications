const express = require('express');
const app = express();
const PORT = 8081;

const usersData = require('../vanilla/user/users.json');

const allowedOrigins = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
];

app.use((req, res, next) => {
    const origin = req.headers.origin;
    if (origin && allowedOrigins.includes(origin)) {
        res.setHeader('Access-Control-Allow-Origin', origin);
    }
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
});


app.get('/', (req, res) => {
    res.send('HelloWorld');
});

app.get('/users', (req, res) => {
    setTimeout(() => {
        res.json(usersData);
    }, 3000);
});

app.get('/api/message', (req, res) => {
    res.json({ message: 'Hello from Express backend!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://127.0.0.1:${PORT}`);
});


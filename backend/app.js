const express = require('express');
const app = express();
const PORT = 8081;

const usersData = require('../vanilla/user/users.json');

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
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


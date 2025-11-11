const express = require('express');
const app = express();
const PORT = 8081;

const usersData = require('../vanilla/user/users.json');

app.get('/', (req, res) => {
    res.send('HelloWorld');
});

app.get('/users', (req, res) => {
    res.json(usersData);
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});



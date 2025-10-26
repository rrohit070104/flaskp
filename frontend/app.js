const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.post('/submit', async (req, res) => {
    try {
        const response = await axios.post('http://backend:5000/submit', req.body);
        res.send(response.data.message);
    } catch (error) {
        res.send('Error: ' + error.message);
    }
});

app.listen(PORT, () => console.log(`Frontend running on http://localhost:${PORT}`));

const express = require('express');
const bodyParser = require('body-parser');
const fetch = (...args) => import('node-fetch').then(({default: f}) => f(...args));

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// serve simple form at /
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// this route receives form from browser and forwards to backend service
app.post('/submit', async (req, res) => {
  try {
    const { itemName, itemDescription } = req.body;

    // internal container DNS: backend:5000
    const backendUrl = 'http://backend:5000/submittodoitem';

    // forward as form data (or JSON)
    const response = await fetch(backendUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemName, itemDescription })
    });

    const data = await response.json();

    res.send(`<p>Submitted! Backend response: ${JSON.stringify(data)}</p><p><a href="/">Back</a></p>`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error forwarding to backend");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Frontend listening on port ${PORT}`));

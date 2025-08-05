const express = require('express');
const fs = require('fs');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

let storage = {};
const DB_FILE = './storage.json';

if (fs.existsSync(DB_FILE)) {
  storage = JSON.parse(fs.readFileSync(DB_FILE));
}

app.get('/api/message/:id', (req, res) => {
  const id = req.params.id;
  const message = storage[id];
  if (message) {
    res.json(message);
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});

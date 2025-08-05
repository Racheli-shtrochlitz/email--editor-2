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

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', 'https://cdn.ampproject.org');
    res.setHeader('AMP-Access-Control-Allow-Source-Origin', 'https://email-editor-2.onrender.com');
    res.setHeader('Access-Control-Expose-Headers', 'AMP-Access-Control-Allow-Source-Origin');
    next();
});

app.get('/api/message/:id', (req, res) => {
    const id = req.params.id;
    const message = storage[id];
    if (message) {
        const rendered = message.template
            .replace('{{subject}}', message.subject)
            .replace('{{{body}}}', message.body);
        res.setHeader('Content-Type', 'text/html');
        res.send(rendered);
    } else {
        res.status(404).json({ error: 'Message not found' });
    }
});

app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});

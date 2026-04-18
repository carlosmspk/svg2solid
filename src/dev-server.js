const express = require('express');
const sass = require('sass');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from src and root
app.use(express.static(path.join(__dirname)));
app.use(express.static(path.join(__dirname, '..')));

// Compile SASS on the fly for CSS requests
app.get('*/style.css', (req, res) => {
    try {
        const sassPath = path.join(__dirname, '../sass/style.scss');
        const result = sass.renderSync({
            file: sassPath,
            sourceMap: true,
            outputStyle: 'expanded'
        });
        res.setHeader('Content-Type', 'text/css');
        res.send(result.css);
    } catch (err) {
        console.error('SASS compilation error:', err.message);
        res.status(500).send(`/* SASS compilation error:\n${err.message}\n*/`);
    }
});

// Serve index.html for SPA routing
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '127.0.0.1', () => {
    console.log(`Dev server running at http://localhost:${PORT}`);
    console.log('Press Ctrl+C to stop');

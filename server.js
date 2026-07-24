const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

// Database connection configuration
const dbConfig = {
    host: 'localhost',
    user: 'root', // IMPORTANT: Use your MySQL username
    password: 'password', // IMPORTANT: Use your MySQL password
    database: 'quote_wall_db'
};

// Middleware
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON request bodies

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API to get all quotes
app.get('/api/quotes', async (req, res) => {
    try {
        const connection = await mysql.createConnection(dbConfig);
        const [rows] = await connection.execute('SELECT * FROM quotes ORDER BY created_at DESC');
        await connection.end();
        res.json(rows);
    } catch (error) {
        console.error('Error fetching quotes:', error);
        res.status(500).json({ error: 'Failed to retrieve quotes' });
    }
});

// API to add a new quote
app.post('/api/quotes', async (req, res) => {
    const { text, author } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Quote text is required' });
    }

    try {
        const connection = await mysql.createConnection(dbConfig);
        const [result] = await connection.execute(
            'INSERT INTO quotes (text, author) VALUES (?, ?)',
            [text, author || 'Anonymous']
        );
        await connection.end();
        res.status(201).json({ id: result.insertId, text, author: author || 'Anonymous' });
    } catch (error) {
        console.error('Error adding quote:', error);
        res.status(500).json({ error: 'Failed to add quote' });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

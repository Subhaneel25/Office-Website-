// --- server.js ---
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors'); // To allow requests from your frontend

const app = express();
app.use(cors()); // Allow all cross-origin requests
app.use(express.json()); // To parse JSON data from requests

// --- Database Connection ---
const db = mysql.createConnection({
    host: 'localhost', // Or your server's IP
    user: 'your_db_user',
    password: 'your_db_password',
    database: 'office_hub_db' // Create this database in MySQL
}).promise();

// --- API Routes ---

// 1. Get all students
app.get('/api/students', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM students ORDER BY rollNo ASC');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch students' });
    }
});

// 2. Add a new student
app.post('/api/students', async (req, res) => {
    const { name, class: studentClass, batch, rollNo } = req.body;
    try {
        await db.query('INSERT INTO students (name, class, batch, rollNo) VALUES (?, ?, ?, ?)', [name, studentClass, batch, rollNo]);
        res.status(201).json({ message: 'Student added successfully' });
    } catch (error) {
         res.status(500).json({ error: 'Failed to add student' });
    }
});

// You would create similar routes for '/api/attendance' (GET and POST)

// --- Start the server ---
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
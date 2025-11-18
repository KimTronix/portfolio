const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Initialize SQLite Database
const db = new sqlite3.Database('./portfolio.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database.');
        initializeDatabase();
    }
});

// Create projects table if it doesn't exist
function initializeDatabase() {
    const createTableQuery = `
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            problem TEXT NOT NULL,
            value TEXT NOT NULL,
            market TEXT NOT NULL,
            feasibility TEXT NOT NULL,
            competition TEXT NOT NULL,
            timestamp INTEGER
        )
    `;

    db.run(createTableQuery, (err) => {
        if (err) {
            console.error('Error creating table:', err.message);
        } else {
            console.log('Projects table ready.');
        }
    });
}

// API Routes

// Get all projects
app.get('/api/projects', (req, res) => {
    const query = 'SELECT * FROM projects ORDER BY timestamp DESC';

    db.all(query, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ projects: rows });
    });
});

// Get single project
app.get('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const query = 'SELECT * FROM projects WHERE id = ?';

    db.get(query, [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: 'Project not found' });
            return;
        }
        res.json({ project: row });
    });
});

// Create new project
app.post('/api/projects', (req, res) => {
    const { title, problem, value, market, feasibility, competition } = req.body;

    if (!title || !problem || !value || !market || !feasibility || !competition) {
        res.status(400).json({ error: 'All fields are required' });
        return;
    }

    const timestamp = Date.now();
    const query = `
        INSERT INTO projects (title, problem, value, market, feasibility, competition, timestamp)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(query, [title, problem, value, market, feasibility, competition, timestamp], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({
            message: 'Project created successfully',
            id: this.lastID
        });
    });
});

// Update project
app.put('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const { title, problem, value, market, feasibility, competition } = req.body;

    if (!title || !problem || !value || !market || !feasibility || !competition) {
        res.status(400).json({ error: 'All fields are required' });
        return;
    }

    const timestamp = Date.now();
    const query = `
        UPDATE projects
        SET title = ?, problem = ?, value = ?, market = ?, feasibility = ?, competition = ?, timestamp = ?
        WHERE id = ?
    `;

    db.run(query, [title, problem, value, market, feasibility, competition, timestamp, id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Project not found' });
            return;
        }
        res.json({ message: 'Project updated successfully' });
    });
});

// Delete project
app.delete('/api/projects/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM projects WHERE id = ?';

    db.run(query, [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (this.changes === 0) {
            res.status(404).json({ error: 'Project not found' });
            return;
        }
        res.json({ message: 'Project deleted successfully' });
    });
});

// Serve the main HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'portfolio.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Database file: ${path.join(__dirname, 'portfolio.db')}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed.');
        }
        process.exit(0);
    });
});

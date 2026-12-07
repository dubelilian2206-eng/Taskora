
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.json({
        message: 'Fantracker Todo API is running!'
    });
});

// Get all todos or filter by completion status
app.get('/api/todos', async (req, res) => {
    try {
        const { completed } = req.query;

        let query = 'SELECT * FROM todos';
        let values = [];

        if (completed !== undefined) {
            if (completed !== 'true' && completed !== 'false') {
                return res.status(400).json({
                    error: 'Completed must be true or false'
                });
            }

            query += ' WHERE is_completed = $1';
            values.push(completed === 'true');
        }

        query += ' ORDER BY created_at DESC';

        const result = await pool.query(query, values);

        res.json(result.rows);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single todo by ID
app.get('/api/todos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        const result = await pool.query(
            'SELECT * FROM todos WHERE id = $1',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        res.json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Create a new todo
app.post('/api/todos', async (req, res) => {
    try {
        const { title, description } = req.body;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                error: 'Task title is required'
            });
        }

        if (
            description !== undefined &&
            description !== null &&
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                error: 'Description must be text'
            });
        }

        const result = await pool.query(
            `INSERT INTO todos (title, description)
             VALUES ($1, $2)
             RETURNING *`,
            [title.trim(), description || null]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a todo
app.patch('/api/todos/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, is_completed } = req.body;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        if (
            title !== undefined &&
            (typeof title !== 'string' || !title.trim())
        ) {
            return res.status(400).json({
                error: 'Task title cannot be empty'
            });
        }

        if (
            description !== undefined &&
            description !== null &&
            typeof description !== 'string'
        ) {
            return res.status(400).json({
                error: 'Description must be text'
            });
        }

        if (
            is_completed !== undefined &&
            typeof is_completed !== 'boolean'
        ) {
            return res.status(400).json({
                error: 'is_completed must be true or false'
            });
        }

        const existing = await pool.query(
            'SELECT * FROM todos WHERE id = $1',
            [id]
        );

        if (existing.rows.length === 0) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        const currentTodo = existing.rows[0];

        const updated = await pool.query(
            `UPDATE todos
             SET title = $1,
                 description = $2,
                 is_completed = $3,
                 updated_at = NOW()
             WHERE id = $4
             RETURNING *`,
            [
                title === undefined ? currentTodo.title : title.trim(),
                description === undefined ? currentTodo.description : description,
                is_completed === undefined ? currentTodo.is_completed : is_completed,
                id
            ]
        );

        res.json(updated.rows[0]);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete a todo
app.delete('/api/todos/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!/^\d+$/.test(id)) {
            return res.status(400).json({
                error: 'Invalid task ID'
            });
        }

        const result = await pool.query(
            'DELETE FROM todos WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                error: 'Task not found'
            });
        }

        res.json({
            message: 'Task deleted successfully',
            deletedTask: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

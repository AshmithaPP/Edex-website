const express = require('express');
const db = require('../db');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

// Get all courses (Public)
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT * FROM courses');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add a new course (Admin only)
router.post('/', [verifyToken, isAdmin], async (req, res) => {
    const { title, description, price, image } = req.body;
    try {
        const [result] = await db.execute(
            'INSERT INTO courses (title, description, price, image) VALUES (?, ?, ?, ?)',
            [title, description, price, image]
        );
        res.json({ success: true, id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Edit course price (Admin only)
router.put('/:id', [verifyToken, isAdmin], async (req, res) => {
    const { price } = req.body;
    try {
        await db.execute('UPDATE courses SET price = ? WHERE id = ?', [price, req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete course (Admin only)
router.delete('/:id', [verifyToken, isAdmin], async (req, res) => {
    try {
        await db.execute('DELETE FROM courses WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

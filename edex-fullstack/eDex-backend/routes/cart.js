const express = require('express');
const db = require('../db');
const { verifyToken, isUser } = require('../middleware/authMiddleware');
const router = express.Router();

// Get cart items for logged-in user
router.get('/', [verifyToken, isUser], async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT c.*, co.title, co.price, co.image FROM cart c JOIN courses co ON c.course_id = co.id WHERE c.user_id = ?',
            [req.userId]
        );
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Add to cart
router.post('/', [verifyToken, isUser], async (req, res) => {
    const { courseId, quantity } = req.body;
    try {
        await db.execute(
            'INSERT INTO cart (user_id, course_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)',
            [req.userId, courseId, quantity || 1]
        );
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Remove from cart
router.delete('/:id', [verifyToken, isUser], async (req, res) => {
    try {
        await db.execute('DELETE FROM cart WHERE id = ? AND user_id = ?', [req.params.id, req.userId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;

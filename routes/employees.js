const express = require('express');
const router = express.Router();
const db = require('../config/db');

// CREATE employee
router.post('/', async (req, res) => {
    try {
        const { name, email, department, salary } = req.body;

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            });
        }

        const [result] = await db.execute(
            `INSERT INTO employees
             (name, email, department, salary)
             VALUES (?, ?, ?, ?)`,
            [name, email, department || null, salary ?? null]
        );

        res.status(201).json({
            message: 'Employee created successfully',
            employeeId: result.insertId
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ all employees
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM employees ORDER BY id DESC'
        );

        res.json(rows);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// READ employee by ID
router.get('/:id', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT * FROM employees WHERE id = ?',
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json(rows[0]);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// UPDATE employee
router.put('/:id', async (req, res) => {
    try {
        const { name, email, department, salary } = req.body;

        const [result] = await db.execute(
            `UPDATE employees
             SET name = ?, email = ?, department = ?, salary = ?
             WHERE id = ?`,
            [name, email, department || null,
             salary ?? null, req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json({ message: 'Employee updated successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE employee
router.delete('/:id', async (req, res) => {
    try {
        const [result] = await db.execute(
            'DELETE FROM employees WHERE id = ?',
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        res.json({ message: 'Employee deleted successfully' });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;

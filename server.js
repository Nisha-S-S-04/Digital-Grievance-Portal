const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static files from the root directory
app.use(express.static(__dirname));

// API: Create a new complaint
app.post('/api/complaints', async (req, res) => {
    const { id, name, email, studentId, category, department, priority, title, description, image, status } = req.body;

    // Validate category value
    const validCategories = ['CSE', 'ISE', 'AIML', 'Hostel', 'Infrastructure', 'Maintenance', 'AdminBlock', 'Other'];
    if (!category || !validCategories.includes(category)) {
        return res.status(400).json({ error: 'Invalid category. Must be one of: CSE, ISE, AIML, Hostel, Infrastructure, Maintenance, AdminBlock, Other' });
    }

    try {
        const sql = `INSERT INTO complaints (id, name, email, studentId, category, department, priority, title, description, image, status, assignedDepartment, departmentResponse) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`;
        const params = [id, name, email || '', studentId || '', category, category, priority || 'Medium', title, description || '', image || '', status || 'Pending', category, null];

        await db.query(sql, params);
        res.json({
            message: 'success',
            data: { id, name, category, department, assignedDepartment: category, title, status }
        });
    } catch (err) {
        console.error('Database error:', err);
        res.status(400).json({ error: err.message });
    }
});

// API: Get all complaints
app.get('/api/complaints', async (req, res) => {
    try {
        const sql = `SELECT * FROM complaints ORDER BY createdAt DESC`;
        const result = await db.query(sql);
        res.json({
            message: 'success',
            data: result.rows
        });
    } catch (err) {
        console.error('Database error:', err);
        res.status(400).json({ error: err.message });
    }
});

// API: Get complaint by ID
app.get('/api/complaints/:id', async (req, res) => {
    try {
        const sql = `SELECT * FROM complaints WHERE id = $1`;
        const result = await db.query(sql, [req.params.id]);
        if (result.rows.length > 0) {
            res.json({ message: 'success', data: result.rows[0] });
        } else {
            res.status(404).json({ error: 'Complaint not found' });
        }
    } catch (err) {
        console.error('Database error:', err);
        res.status(400).json({ error: err.message });
    }
});

// API: Update complaint status & assignment
app.patch('/api/complaints/:id/status', async (req, res) => {
    const { status, assignedDepartment, departmentResponse } = req.body;

    // Dynamically build setup based on provided fields
    let setClauses = [];
    let params = [];
    let paramIndex = 1;

    if (status !== undefined) { setClauses.push(`status = $${paramIndex++}`); params.push(status); }
    if (assignedDepartment !== undefined) { setClauses.push(`assignedDepartment = $${paramIndex++}`); params.push(assignedDepartment); }
    if (departmentResponse !== undefined) { setClauses.push(`departmentResponse = $${paramIndex++}`); params.push(departmentResponse); }

    if (setClauses.length === 0) {
        return res.status(400).json({ error: "No update fields provided." });
    }

    params.push(req.params.id);
    const sql = `UPDATE complaints SET ${setClauses.join(", ")} WHERE id = $${paramIndex}`;

    try {
        const result = await db.query(sql, params);
        res.json({
            message: 'success',
            changes: result.rowCount
        });
    } catch (err) {
        console.error('Database error:', err);
        res.status(400).json({ error: err.message });
    }
});

// API: Student Register
app.post('/api/register', async (req, res) => {
    const { studentId, name, password } = req.body;

    // Check if ID is provided
    if (!studentId || !name || !password) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const sql = `INSERT INTO students (studentId, name, password) VALUES ($1, $2, $3)`;
        console.log("Registering:", { studentId, name, password });
        await db.query(sql, [studentId.toUpperCase(), name, password]);
        res.json({ message: "Registration successful" });
    } catch (err) {
        console.error("Database registration error:", err);
        // Check for PostgreSQL unique violation
        if (err.code === '23505') { // unique_violation
            return res.status(400).json({ error: "Student ID already registered" });
        }
        return res.status(500).json({ error: "Database error during registration: " + err.message });
    }
});

// API: Student Login
app.post('/api/login', async (req, res) => {
    const { studentId, password } = req.body;

    if (!studentId || !password) {
        return res.status(400).json({ error: "Missing required fields" });
    }

    try {
        const sql = `SELECT * FROM students WHERE studentId = $1 AND password = $2`;
        const result = await db.query(sql, [studentId.toUpperCase(), password]);
        if (result.rows.length > 0) {
            // Found matched user credentials
            res.json({ message: 'success', data: { studentId: result.rows[0].studentId, name: result.rows[0].name } });
        } else {
            // Invalid ID or Password
            res.status(401).json({ error: 'Invalid login credentials' });
        }
    } catch (err) {
        console.error('Database error during login:', err);
        return res.status(500).json({ error: "Database error during login" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

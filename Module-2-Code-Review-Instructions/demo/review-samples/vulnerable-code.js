// vulnerable-code.js
// This file intentionally contains security vulnerabilities for review exercises.
// DO NOT use this code in production!

import express from 'express';
import pg from 'pg';

const app = express();
app.use(express.json());

// ❌ VULNERABILITY: Hardcoded database credentials
const pool = new pg.Pool({
    host: 'localhost',
    port: 5432,
    database: 'myapp',
    user: 'admin',
    password: 'P@ssw0rd123!'
});

// ❌ VULNERABILITY: SQL Injection — user input concatenated into query
app.get('/users', async (req, res) => {
    const name = req.query.name;
    const result = await pool.query(
        "SELECT * FROM users WHERE name = '" + name + "'"
    );
    // ❌ VULNERABILITY: Returns ALL fields including password
    res.json(result.rows);
});

// ❌ VULNERABILITY: No input validation, no auth, plain text password comparison
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const result = await pool.query(
        `SELECT * FROM users WHERE email = '${email}'`
    );

    const user = result.rows[0];

    // ❌ VULNERABILITY: Plain text password comparison
    if (user && user.password === password) {
        res.json({ message: 'Login successful', user: user });
    } else {
        res.json({ message: 'Invalid credentials' });
    }
});

// ❌ VULNERABILITY: No authorization check — anyone can delete any user
app.delete('/users/:id', async (req, res) => {
    await pool.query(`DELETE FROM users WHERE id = ${req.params.id}`);
    res.json({ message: 'User deleted' });
});

// ❌ VULNERABILITY: Error details exposed to client
app.get('/users/:id', async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT * FROM users WHERE id = ${req.params.id}`
        );
        res.json(result.rows[0]);
    } catch (err) {
        // ❌ VULNERABILITY: Stack trace exposed in response
        res.status(500).json({ error: err.stack });
    }
});

// ❌ VULNERABILITY: No helmet, no CORS config, no rate limiting
app.listen(3000, () => {
    console.log('Server running on port 3000');
});

export default app;

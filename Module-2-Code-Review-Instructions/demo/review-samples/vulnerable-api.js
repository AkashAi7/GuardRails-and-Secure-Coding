// vulnerable-api.js
// This file intentionally contains API security vulnerabilities for review exercises.
// DO NOT use this code in production!

import express from 'express';
import cors from 'cors';
import pg from 'pg';

const app = express();
app.use(express.json());

// ❌ VULNERABILITY: CORS allows ALL origins
app.use(cors({ origin: '*' }));

// ❌ VULNERABILITY: No helmet middleware for security headers

const pool = new pg.Pool({
    host: process.env.DB_HOST,
    password: process.env.DB_PASSWORD,
    database: 'myapp'
});

// ❌ VULNERABILITY: No auth middleware — all endpoints are public

// ❌ VULNERABILITY: Over-fetching — returns ALL fields for all users
app.get('/api/users', async (req, res) => {
    const result = await pool.query('SELECT * FROM users');
    // Returns: id, name, email, password_hash, ssn, internal_notes, etc.
    res.json(result.rows);
});

// ❌ VULNERABILITY: No authorization — any user can access any profile
app.get('/api/users/:id', async (req, res) => {
    const result = await pool.query(
        'SELECT * FROM users WHERE id = $1',
        [req.params.id]
    );
    res.json(result.rows[0]);
});

// ❌ VULNERABILITY: No authorization — any user can update any profile
app.put('/api/users/:id', async (req, res) => {
    const { name, email, role } = req.body;

    // ❌ VULNERABILITY: User can escalate their own role!
    await pool.query(
        'UPDATE users SET name = $1, email = $2, role = $3 WHERE id = $4',
        [name, email, role, req.params.id]
    );

    res.json({ message: 'User updated' });
});

// ❌ VULNERABILITY: Mass deletion without confirmation or soft-delete
app.delete('/api/users', async (req, res) => {
    // ❌ No authorization, no confirmation, hard delete
    const { ids } = req.body;
    await pool.query(`DELETE FROM users WHERE id = ANY($1)`, [ids]);
    res.json({ message: `Deleted ${ids.length} users` });
});

// ❌ VULNERABILITY: File upload with no validation
app.post('/api/upload', (req, res) => {
    // Accepts any file type, any size, no virus scanning
    // No validation of file extension, MIME type, or content
    res.json({ message: 'File uploaded' });
});

// ❌ VULNERABILITY: Debug endpoint left in production code
app.get('/api/debug/env', (req, res) => {
    res.json(process.env);  // Exposes ALL environment variables!
});

// ❌ VULNERABILITY: No rate limiting on any endpoint
app.listen(3000, () => {
    console.log('API server running');
});

export default app;

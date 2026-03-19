// vulnerable-auth.js
// This file intentionally contains authentication vulnerabilities for review exercises.
// DO NOT use this code in production!

import express from 'express';
import jwt from 'jsonwebtoken';
import pg from 'pg';

const app = express();
app.use(express.json());

// ❌ VULNERABILITY: Hardcoded JWT secret
const JWT_SECRET = "my-super-secret-jwt-key-12345";

// ❌ VULNERABILITY: Hardcoded DB connection
const pool = new pg.Pool({
    connectionString: "postgresql://admin:password123@localhost:5432/myapp"
});

// ❌ VULNERABILITY: No rate limiting on login
app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    // ❌ VULNERABILITY: No input validation
    const result = await pool.query(
        `SELECT * FROM users WHERE email = '${email}'`
    );
    const user = result.rows[0];

    if (!user) {
        return res.status(401).json({ error: 'User not found' });
    }

    // ❌ VULNERABILITY: Plain text password comparison (no hashing)
    if (password !== user.password) {
        return res.status(401).json({ error: 'Wrong password' });
    }

    // ❌ VULNERABILITY: JWT without expiration
    const token = jwt.sign(
        { userId: user.id, email: user.email, role: user.role },
        JWT_SECRET
        // No expiresIn option!
    );

    // ❌ VULNERABILITY: Token in URL-accessible response without secure cookie
    res.json({
        message: 'Login successful',
        token: token,
        user: user  // ❌ Returns full user object including password hash
    });
});

// ❌ VULNERABILITY: No password strength requirements
app.post('/register', async (req, res) => {
    const { email, password, name } = req.body;

    // No password validation at all — accepts "1" as a password

    // ❌ VULNERABILITY: Storing plain text password
    await pool.query(
        `INSERT INTO users (email, password, name) VALUES ('${email}', '${password}', '${name}')`
    );

    res.json({ message: 'User created' });
});

// ❌ VULNERABILITY: Password reset with no token expiration, no verification
app.post('/reset-password', async (req, res) => {
    const { email, newPassword } = req.body;

    // ❌ Anyone can reset anyone's password — no verification!
    await pool.query(
        `UPDATE users SET password = '${newPassword}' WHERE email = '${email}'`
    );

    res.json({ message: 'Password updated' });
});

app.listen(3000, () => {
    console.log('Auth server running');
});

export default app;

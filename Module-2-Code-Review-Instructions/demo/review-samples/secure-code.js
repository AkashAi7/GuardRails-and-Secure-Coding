// secure-code.js
// This file demonstrates secure patterns — the "after" comparison for review exercises.
// This is what code SHOULD look like after following custom instructions.

import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import bcrypt from 'bcrypt';
import pg from 'pg';

const app = express();

// ✅ Security headers
app.use(helmet());

// ✅ CORS with specific origins
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true
}));

// ✅ Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);

app.use(express.json({ limit: '10kb' }));

// ✅ Database connection using environment variables
const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432', 10),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    max: 20
});

/**
 * Authentication middleware — verifies JWT and attaches user to request.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
const authenticate = (req, res, next) => {
    // JWT verification logic would go here
    // req.user = { id, email, role }
    next();
};

/**
 * Authorization middleware — checks if user has required role.
 * @param {string[]} allowedRoles - Roles permitted to access the route
 */
const authorize = (allowedRoles) => (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
            success: false,
            data: null,
            error: { code: 'FORBIDDEN', message: 'Insufficient permissions' }
        });
    }
    next();
};

// ✅ Parameterized query, input validation, filtered response
app.get('/users', authenticate, async (req, res) => {
    try {
        const name = req.query.name;

        if (name && (typeof name !== 'string' || name.length > 100)) {
            return res.status(400).json({
                success: false,
                data: null,
                error: { code: 'INVALID_INPUT', message: 'Name must be a string under 100 characters' }
            });
        }

        const query = name
            ? { text: 'SELECT id, name, email FROM users WHERE name ILIKE $1', values: [`%${name}%`] }
            : { text: 'SELECT id, name, email FROM users' };

        const result = await pool.query(query);

        // ✅ Only return safe fields (no password, no internal data)
        res.json({
            success: true,
            data: result.rows,
            error: null
        });
    } catch (err) {
        console.error({ message: 'Failed to fetch users', error: err.message, route: '/users' });
        res.status(500).json({
            success: false,
            data: null,
            error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }
        });
    }
});

// ✅ Secure login with bcrypt and rate limiting
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });

app.post('/login', loginLimiter, async (req, res) => {
    try {
        const { email, password } = req.body;

        // ✅ Input validation
        if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({
                success: false,
                data: null,
                error: { code: 'INVALID_INPUT', message: 'Email and password are required' }
            });
        }

        // ✅ Parameterized query
        const result = await pool.query(
            'SELECT id, email, password_hash, role FROM users WHERE email = $1',
            [email]
        );

        const user = result.rows[0];

        // ✅ Constant time comparison, bcrypt hash check
        if (!user || !(await bcrypt.compare(password, user.password_hash))) {
            return res.status(401).json({
                success: false,
                data: null,
                error: { code: 'AUTH_FAILED', message: 'Invalid email or password' }
            });
        }

        // ✅ Response does NOT include password or sensitive internal fields
        res.json({
            success: true,
            data: { id: user.id, email: user.email, role: user.role },
            error: null
        });
    } catch (err) {
        console.error({ message: 'Login failed', error: err.message });
        res.status(500).json({
            success: false,
            data: null,
            error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }
        });
    }
});

// ✅ Delete with authorization check
app.delete('/users/:id', authenticate, authorize(['admin']), async (req, res) => {
    try {
        const userId = parseInt(req.params.id, 10);
        if (isNaN(userId)) {
            return res.status(400).json({
                success: false,
                data: null,
                error: { code: 'INVALID_INPUT', message: 'User ID must be a number' }
            });
        }

        await pool.query('DELETE FROM users WHERE id = $1', [userId]);

        res.json({
            success: true,
            data: { deleted: userId },
            error: null
        });
    } catch (err) {
        console.error({ message: 'Delete failed', error: err.message, userId: req.params.id });
        res.status(500).json({
            success: false,
            data: null,
            error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }
        });
    }
});

// ✅ Generic error handler (4 params, no stack trace exposure)
app.use((err, req, res, next) => {
    console.error({ message: 'Unhandled error', error: err.message, path: req.path });
    res.status(500).json({
        success: false,
        data: null,
        error: { code: 'INTERNAL_ERROR', message: 'An unexpected error occurred' }
    });
});

const PORT = parseInt(process.env.PORT || '3000', 10);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;

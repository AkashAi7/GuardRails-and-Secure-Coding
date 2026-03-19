import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

// --- DEMO: Routes below are intentionally minimal ---
// These are starting points. Use Copilot Chat to add features
// and observe how custom instructions shape the output.

// Basic root route
app.get('/', (req, res) => {
    res.json({ message: 'Demo app is running' });
});

// TODO: Ask Copilot to add a /health endpoint
// TODO: Ask Copilot to add a /users endpoint with DB query
// TODO: Ask Copilot to add authentication middleware

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

export default app;

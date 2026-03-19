# Demo App — Instructor Walkthrough

## Purpose
This minimal Express app is used to demonstrate the **before and after** effect of custom instructions on Copilot-generated code.

---

## Demo Flow (5-7 minutes)

### Part A: WITHOUT Custom Instructions (Before)

1. Ensure there is NO `.github/copilot-instructions.md` file in the workspace
2. Open `server.js` in VS Code
3. Open Copilot Chat and ask:

   > **"Add a GET /users endpoint that accepts a name query parameter and searches the database for matching users"**

4. **Expected (likely) output** — code that may have issues:
   - String concatenation in SQL: `` `SELECT * FROM users WHERE name = '${name}'` ``
   - May use `require` instead of `import`
   - May use `var` or `let` unnecessarily
   - May lack input validation
   - May lack proper error handling

5. **Save this output** (copy to a temp file or screenshot) for comparison

---

### Part B: WITH Custom Instructions (After)

1. Create `.github/copilot-instructions.md` with these rules:

```markdown
# Project Standards

## Language
- Use ES Modules (import/export), never CommonJS (require)
- Use const by default. Never use var.
- Use async/await for all asynchronous operations

## Security (MANDATORY)
- NEVER concatenate user input into SQL queries
- ALWAYS use parameterized queries: `db.query("SELECT * FROM users WHERE name = $1", [name])`
- ALWAYS validate user input before processing
- NEVER expose stack traces in error responses

## API Format
- All responses: `{ success: boolean, data: any, error: string | null }`
- Always return appropriate HTTP status codes

## Error Handling
- Wrap all async route handlers in try/catch
- Log errors with context: `console.error({ error: err.message, route: req.path })`
```

2. Reload VS Code window
3. Ask the **EXACT same question** again:

   > **"Add a GET /users endpoint that accepts a name query parameter and searches the database for matching users"**

4. **Expected output** — improved code:
   - Uses parameterized query: `db.query("SELECT * FROM users WHERE name = $1", [name])`
   - Uses `import` syntax
   - Uses `const`
   - Validates input
   - Has try/catch with proper error handling
   - Returns standardized API format

---

### Part C: Side-by-Side Comparison

Show both outputs and highlight:

| Aspect | Without Instructions | With Instructions |
|--------|---------------------|-------------------|
| SQL | String concatenation ❌ | Parameterized query ✅ |
| Imports | May use require | Uses ES import ✅ |
| Variables | var/let | const ✅ |
| Validation | None | Input validated ✅ |
| Error Handling | Minimal | try/catch with logging ✅ |
| Response Format | Raw data | Standardized format ✅ |

---

## Key Talking Points

1. **Custom instructions are invisible to developers** — they don't need to remember rules; Copilot applies them automatically
2. **Security becomes a default**, not an afterthought
3. **Team consistency** — every developer gets the same quality bar
4. **Instructions are version-controlled** — they evolve with the project
5. **They're not magic** — developers still need to review, but the baseline is much higher

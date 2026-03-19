# Reference Solution: Complete copilot-instructions.md

This is an example of a comprehensive, production-ready instructions file combining all exercises.

---

```markdown
# Copilot Instructions — Node.js Full-Stack Application

## Project Overview
- **Backend:** Node.js 20, Express.js 4.x, PostgreSQL (pg driver)
- **Frontend:** React 18, functional components, hooks
- **Auth:** JWT with refresh tokens
- **Testing:** Jest + Supertest (backend), React Testing Library (frontend)
- **Package Manager:** npm

## Language & Syntax
- Use ES Modules (import/export) — NEVER use CommonJS (require)
- Use `const` by default. Use `let` only when reassignment is truly needed. Never use `var`.
- Use async/await — never use callbacks or .then() chains
- Use template literals for string interpolation
- Use optional chaining (?.) and nullish coalescing (??) where appropriate
- Use destructuring for objects and arrays when it improves readability

## Naming Conventions
- Files: kebab-case (`user-service.js`, `auth-middleware.js`)
- Variables & functions: camelCase (`getUserById`, `isAuthenticated`)
- Constants: UPPER_SNAKE_CASE (`MAX_RETRY_COUNT`, `DEFAULT_TIMEOUT`)
- Classes: PascalCase (`UserRepository`, `AuthService`)
- React components: PascalCase file and export (`UserProfile.jsx`)

## File & Function Structure
- One module/component per file
- Maximum function length: 30 lines — break up longer functions
- Order: imports → constants → helpers → main functions → exports
- Export at the bottom of the file

## Security Rules (MANDATORY — Always Follow)

### SQL Injection Prevention
- NEVER concatenate user input into SQL queries
- ALWAYS use parameterized queries: `db.query("SELECT * FROM users WHERE id = $1", [id])`

### Input Validation
- Always validate and sanitize all user input (body, params, query, headers)
- Use allowlists over denylists
- Validate type, length, range, and format

### Authentication & Secrets
- Hash passwords with bcrypt (minimum 12 rounds)
- Never expose passwords, tokens, or keys in logs or API responses
- NEVER hardcode secrets — use environment variables via process.env
- Set secure, httpOnly, sameSite flags on all cookies

### XSS Prevention
- Always escape output containing user data
- Never use innerHTML with unsanitized data
- Use textContent or framework auto-escaping

### Security Headers
- Use helmet middleware on all Express apps
- Configure CORS with specific allowed origins (never use `origin: '*'` in production)

## Backend Patterns (Express)

### Routes
- Group by resource in `routes/` using Express Router
- Never define routes directly on the app object
- Apply middleware at the router level

### Database
- Use a connection pool — never create per-request connections
- Wrap queries in a repository layer (`repositories/user-repository.js`)
- Use transactions for multi-step writes

### API Response Format
```json
{
  "success": true,
  "data": null,
  "error": { "code": "NOT_FOUND", "message": "User not found" },
  "meta": { "page": 1, "limit": 20, "total": 0 }
}
```

### Error Handling
- Wrap all async handlers in try/catch
- Use 4-param error middleware: `(err, req, res, next)`
- Return appropriate HTTP status codes
- Log errors with context: `{ error, route, userId, requestId }`
- Never expose stack traces in production responses

## Frontend Patterns (React)
- Functional components only — no class components
- Custom hooks in `hooks/` prefixed with `use`
- API calls through centralized `api/` module (never raw fetch in components)
- Always handle loading, error, and success states

## Logging
- Structured JSON format
- Include: timestamp, level, message, context (requestId, userId)
- Levels: error, warn, info, debug

## Comments & Documentation
- JSDoc on all exported functions
- No obvious comments ("increment i")
- DO comment: business logic, workarounds, non-obvious decisions
- TODOs require ticket: `// TODO(TICKET-123): description`

## Testing
- File naming: `<module>.test.js`
- describe/it blocks with descriptive names starting with "should"
- AAA pattern: Arrange → Act → Assert
- Factory functions for test data
```

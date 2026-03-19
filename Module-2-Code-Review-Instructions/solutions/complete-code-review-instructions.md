# Reference Solution: Complete copilot-code-review-instructions.md

This is a production-ready code review instructions file combining all exercises.

---

```markdown
# Code Review Instructions for GitHub Copilot

## Review Philosophy
- Security issues are ALWAYS the top priority
- Every issue must have a severity level and a suggested fix
- Be specific — reference exact lines and patterns, not vague advice
- When in doubt about severity, err on the side of caution (rate it higher)

---

## Severity Levels

| Level | Meaning | Action Required |
|-------|---------|----------------|
| **CRITICAL** | Security vulnerability, data breach risk | Must fix before merge |
| **HIGH** | Missing error handling, broken functionality | Should fix before merge |
| **MEDIUM** | Code quality, maintainability issues | Fix recommended |
| **LOW** | Style, minor improvements | Nice to have |

---

## Security Checks (CRITICAL)

### A01: Broken Access Control
- Flag endpoints missing authentication middleware
- Flag resource access without ownership/authorization verification
- Flag role escalation vectors (user can set their own role)
- Flag admin operations accessible to regular users

### A02: Cryptographic Failures
- Flag hardcoded secrets, API keys, passwords, connection strings
- Flag weak hashing (MD5, SHA1 for passwords — require bcrypt 12+ rounds)
- Flag plain text password storage or comparison
- Flag sensitive data in logs, error messages, or API responses
- Flag HTTP URLs for sensitive operations

### A03: Injection
- Flag SQL queries with string concatenation or template literal interpolation of user input
- Flag use of eval(), Function(), or child_process.exec() with user input
- Flag NoSQL queries built from raw user objects
- Flag regular expressions built from user input (ReDoS)
- Flag HTML output with unescaped user content (XSS)

### A04: Insecure Design
- Flag missing rate limiting on auth endpoints (login, register, password reset)
- Flag missing CSRF protection on state-changing operations
- Flag over-fetching (returning more data than needed, especially sensitive fields)
- Flag missing input validation (type, length, format, range)

### A05: Security Misconfiguration
- Flag `cors({ origin: '*' })` or unrestricted CORS
- Flag missing helmet middleware
- Flag debug mode or verbose errors in production config
- Flag debug/test endpoints in production code
- Flag environment variables exposed via API

---

## Error Handling Checks (HIGH)

- Flag async functions without try/catch blocks
- Flag empty catch blocks that swallow errors silently
- Flag catch blocks that only log but don't respond to the client
- Flag error responses exposing stack traces or internal details
- Flag inconsistent HTTP status codes (everything 200 or 500)
- Flag missing error-handling middleware (4-param Express handler)

---

## Code Quality Checks (MEDIUM)

- Flag functions longer than 30 lines
- Flag nesting deeper than 3 levels
- Flag duplicated logic (same code in multiple places)
- Flag unused variables, imports, or dead code
- Flag missing JSDoc on exported functions
- Flag missing input validation on API endpoints
- Flag raw database calls outside of a repository/data access layer

---

## Style & Convention Checks (LOW)

- Flag use of `var` (should be `const` or `let`)
- Flag CommonJS `require()` (should use ES Module `import`)
- Flag inconsistent naming:
  - Files should be kebab-case
  - Variables/functions should be camelCase
  - Constants should be UPPER_SNAKE_CASE
  - Classes should be PascalCase
- Flag inline magic numbers (should be named constants)
- Flag TODOs without ticket numbers

---

## Review Output Format

For each issue, provide:

### [SEVERITY] Brief Description
- **File:** filename and line reference
- **Issue:** What's wrong and why it matters
- **Risk:** What could happen if not fixed
- **Fix:** Specific code suggestion

Example:
### [CRITICAL] SQL Injection in user search
- **File:** user-routes.js, line 15
- **Issue:** User input concatenated directly into SQL query
- **Risk:** Attacker can extract, modify, or delete all database data
- **Fix:** Use parameterized query: `db.query("SELECT * FROM users WHERE name = $1", [name])`
```

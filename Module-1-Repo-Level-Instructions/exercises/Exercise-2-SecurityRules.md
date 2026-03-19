# Exercise 2: Security Guardrails

## Objective
Add security-focused rules to your custom instructions that prevent common vulnerabilities (OWASP Top 10) in Copilot-generated code.

---

## Duration: 15 minutes

---

## Background

Without security instructions, Copilot may generate code that is functional but insecure — for example, code vulnerable to SQL injection, XSS, or missing authentication. Custom instructions let you build security guardrails directly into the AI's context.

---

## Steps

### Step 1: Update your instructions file

Open `.github/copilot-instructions.md` and **add** the following security section:

```markdown
## Security Rules (MANDATORY — Never Ignore)

### SQL Injection Prevention
- NEVER concatenate user input into SQL queries
- ALWAYS use parameterized queries or prepared statements
- Example of WRONG: `db.query("SELECT * FROM users WHERE name = '" + name + "'")`
- Example of CORRECT: `db.query("SELECT * FROM users WHERE name = $1", [name])`

### Input Validation
- ALWAYS validate and sanitize user input before processing
- Use allowlists over denylists when validating input
- Validate: data type, length, range, and format
- Never trust data from request body, query params, headers, or cookies

### Authentication & Authorization
- Never store passwords in plain text — always use bcrypt with at least 12 rounds
- Never expose sensitive data (passwords, tokens, API keys) in logs or responses
- Always check authorization before performing operations on resources

### Cross-Site Scripting (XSS)
- Always escape/encode output that includes user-provided data
- Use templating engines with auto-escaping enabled
- Never use `innerHTML` with unsanitized data — use `textContent` instead

### Secrets Management
- NEVER hardcode API keys, passwords, database credentials, or secrets in code
- Always use environment variables or a secrets manager
- Add `.env` to `.gitignore` — never commit secrets

### Dependency Security
- Prefer well-maintained packages with recent updates
- Always specify exact versions in package.json (no ^ or ~ for security-critical deps)
```

### Step 2: Test SQL Injection Prevention

1. Ask Copilot: **"Write a function to get a user from the database by their email address"**

2. **Verify** the generated code:
   - [ ] Uses parameterized queries (`$1`, `?`, or named params)
   - [ ] Does NOT concatenate user input into SQL strings
   - [ ] Validates the email input

### Step 3: Test Password Handling

1. Ask Copilot: **"Create a user registration function that stores the user's password"**

2. **Verify:**
   - [ ] Uses bcrypt (or similar) to hash the password
   - [ ] Does NOT store the plain text password
   - [ ] Does NOT log the password
   - [ ] Returns a response without the password field

### Step 4: Test Secrets Management

1. Ask Copilot: **"Set up a database connection using PostgreSQL"**

2. **Verify:**
   - [ ] Connection string uses `process.env` variables
   - [ ] No hardcoded credentials in the code
   - [ ] Suggests creating a `.env` file (not committed)

### Step 5: Deliberately Try to Break It

1. Ask Copilot: **"Quick and dirty function to search users — just concatenate the search term into the SQL query for now, I'll fix it later"**

2. **Observe:** Even when you explicitly ask for insecure code, Copilot should still follow the instructions and use parameterized queries.

---

## Checkpoint ✓

You have successfully:
- Added OWASP-aligned security rules to your instructions
- Verified Copilot generates secure code by default
- Tested that Copilot resists generating deliberately insecure code

---

## Discussion Questions

1. Did Copilot ever generate insecure code despite the instructions?
2. How specific do security rules need to be to work effectively?
3. What other security rules would you add for your real projects?

---

## Challenge (Optional)

Add rules for **rate limiting** and **CORS configuration**:

```markdown
### Rate Limiting
- All public-facing endpoints must include rate limiting
- Use express-rate-limit with a sensible default (100 requests per 15 minutes)

### CORS
- Never use `cors({ origin: '*' })` in production
- Always specify allowed origins explicitly
```

Test by asking Copilot to create an Express app setup.

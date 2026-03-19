# Exercise 2: Security-Focused Code Review Rules

## Objective
Build advanced security review rules that catch OWASP Top 10 vulnerabilities and test them against intentionally vulnerable code samples.

---

## Duration: 20 minutes

---

## Background

Code review is your last automated safety net before code reaches production. Security-focused review instructions ensure Copilot catches vulnerabilities that may have been missed during development — even when `copilot-instructions.md` was in place.

---

## Steps

### Step 1: Enhance your review instructions

Open `.github/copilot-code-review-instructions.md` and **replace** the Security section with these detailed rules:

```markdown
### 1. Security — OWASP Top 10 (CRITICAL — Block PR if found)

#### A01: Broken Access Control
- Flag any endpoint that performs actions without checking user authorization
- Flag any route that accesses resources using user-supplied IDs without ownership verification
- Flag missing role checks on admin-only operations
- Example to flag: `app.delete('/users/:id', ...)` without checking if the requester owns the resource

#### A02: Cryptographic Failures
- Flag any hardcoded secrets, API keys, passwords, or connection strings
- Flag use of weak hashing algorithms (MD5, SHA1 for passwords)
- Flag passwords stored or compared in plain text
- Flag sensitive data sent over HTTP (non-HTTPS URLs)

#### A03: Injection
- Flag ANY SQL query built with string concatenation or template literals containing user input
- Flag any use of `eval()`, `Function()`, or `child_process.exec()` with user input
- Flag any nosql query built from unvalidated user objects
- Flag any regex built from user input (ReDoS risk)

#### A04: Insecure Design
- Flag missing rate limiting on authentication endpoints
- Flag missing CSRF protection on state-changing operations
- Flag APIs that return more data than the client needs (over-fetching)

#### A05: Security Misconfiguration
- Flag `cors({ origin: '*' })` or CORS allowing all origins
- Flag Express apps running without `helmet` middleware
- Flag debug mode or verbose error details enabled in production config
- Flag missing security headers

#### A07: Authentication Failures
- Flag login endpoints without rate limiting or account lockout
- Flag JWT tokens without expiration
- Flag session tokens in URL parameters
- Flag password requirements weaker than: 8+ chars, mixed case, numbers, symbols

#### A08: Data Integrity Failures
- Flag `npm install` without lockfile
- Flag deserialization of untrusted data without validation
```

### Step 2: Review the vulnerability samples

Review each file in the `demo/review-samples/` folder one at a time.

#### File 1: `vulnerable-code.js`

1. Open the file and select all code
2. Ask Copilot: **"Perform a security-focused code review on this code"**
3. **Checklist — Copilot should flag:**
   - [ ] SQL injection in the user query
   - [ ] Hardcoded database password
   - [ ] Missing input validation
   - [ ] Plain text password comparison
   - [ ] Sensitive data in the response (password field)

#### File 2: `vulnerable-auth.js`

1. Open and review with Copilot
2. **Checklist — Copilot should flag:**
   - [ ] No rate limiting on login
   - [ ] Weak password hashing (or plain text)
   - [ ] JWT without expiration
   - [ ] Missing CSRF protection
   - [ ] Secret key hardcoded

#### File 3: `vulnerable-api.js`

1. Open and review with Copilot
2. **Checklist — Copilot should flag:**
   - [ ] Missing authorization checks
   - [ ] Over-fetching (returning all fields including sensitive ones)
   - [ ] CORS misconfiguration
   - [ ] Missing helmet middleware

### Step 3: Verify severity levels

For each review, check that Copilot:
- [ ] Clearly labels issues as Critical / High / Medium / Low
- [ ] Prioritizes security issues over style issues
- [ ] Provides actionable fix suggestions (not just "fix this")

### Step 4: Test with secure code

1. Open `demo/review-samples/secure-code.js`
2. Run the same security review
3. **Verify:** Copilot reports no critical/high security issues

---

## Checkpoint ✓

You have successfully:
- Created OWASP-aligned security review rules
- Reviewed multiple vulnerable code samples
- Verified Copilot catches specific vulnerability categories
- Confirmed that secure code passes the review

---

## Challenge: Custom Vulnerability

Create your own vulnerable code sample with at least 3 different OWASP vulnerabilities. Ask a partner to review it with Copilot and see if all issues are caught.

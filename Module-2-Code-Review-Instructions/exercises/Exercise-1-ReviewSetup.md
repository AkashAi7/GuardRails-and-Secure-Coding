# Exercise 1: Code Review Setup — Your First Review Instructions File

## Objective
Create a `.github/copilot-code-review-instructions.md` file and use Copilot to review code against your custom criteria.

---

## Duration: 15 minutes

---

## Steps

### Step 1: Create the review instructions file

1. In the `.github/` folder (create it if needed), create `copilot-code-review-instructions.md`
2. Add the following content:

```markdown
# Code Review Instructions

## Review Focus Areas
When reviewing code, prioritize these areas in order:

### 1. Security (Critical)
- Flag any hardcoded secrets, API keys, or credentials
- Flag SQL queries using string concatenation instead of parameterized queries
- Flag missing input validation on user-provided data
- Flag sensitive data exposure in logs or API responses

### 2. Error Handling (High)
- Flag async functions without try/catch blocks
- Flag catch blocks that swallow errors silently (empty catch)
- Flag missing HTTP status codes (everything returning 200 or 500)
- Flag error responses that expose internal stack traces

### 3. Code Quality (Medium)
- Flag functions longer than 30 lines
- Flag deeply nested code (more than 3 levels of nesting)
- Flag duplicated logic that should be extracted
- Flag unused variables or imports

### 4. Best Practices (Low)
- Flag use of `var` (should be `const` or `let`)
- Flag use of CommonJS `require` (should use ES Module `import`)
- Flag missing JSDoc on exported functions
- Flag inconsistent naming conventions

## Review Format
For each issue found, provide:
1. **Severity:** Critical / High / Medium / Low
2. **Location:** File and line reference
3. **Issue:** Clear description of the problem
4. **Fix:** Suggested code fix
```

### Step 2: Reload VS Code

Press `Ctrl+Shift+P` → "Reload Window"

### Step 3: Review vulnerable code

1. Open the file at `../demo/review-samples/vulnerable-code.js`
2. Select all the code (`Ctrl+A`)
3. Open Copilot Chat and ask:

   > **"Review this code for issues based on our review standards"**

4. **Verify Copilot's review includes:**
   - [ ] Identifies the SQL injection vulnerability
   - [ ] Flags the hardcoded database credentials
   - [ ] Notes the missing input validation
   - [ ] Mentions the missing error handling
   - [ ] Categorizes issues by severity
   - [ ] Provides fix suggestions

### Step 4: Try a targeted review

Instead of reviewing all code, try a focused review:

> **"Review this code specifically for security vulnerabilities"**

**Verify:**
- [ ] Copilot focuses on security issues (not style)
- [ ] Provides clear severity levels
- [ ] Suggests specific, actionable fixes

### Step 5: Review clean code

1. Open `../demo/review-samples/secure-code.js`
2. Ask Copilot to review it
3. **Verify:** Copilot should find fewer/no critical issues and may note minor improvements only

---

## Checkpoint ✓

You have successfully:
- Created a code review instructions file
- Used Copilot to review code with your custom criteria
- Verified that reviews are categorized by severity
- Confirmed that secure code passes review

---

## Discussion

1. How does the review change compared to asking Copilot to review without instructions?
2. Which review rules were most useful?
3. What rules would you add for your team's specific needs?

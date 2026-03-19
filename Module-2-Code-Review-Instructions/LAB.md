# Module 2: Code Review Custom Instructions

## Lab Guide

### Objective
Learn how to create and use `.github/copilot-code-review-instructions.md` to standardize how GitHub Copilot reviews code in Pull Requests and in the VS Code editor.

---

## Background

GitHub Copilot can review code in two contexts:

| Context | How | Instructions File |
|---------|-----|-------------------|
| **GitHub.com** (PR Reviews) | Copilot reviews PRs automatically or on-demand | `.github/copilot-code-review-instructions.md` |
| **VS Code** (Editor Reviews) | Use Copilot Chat "review" command or selection review | `.github/copilot-code-review-instructions.md` |

### How Code Review Instructions Work

```
Developer opens a Pull Request (or requests a review in VS Code)
        │
        ▼
Copilot reads .github/copilot-code-review-instructions.md
        │
        ▼
Copilot reviews the code diff against your custom criteria
        │
        ▼
Copilot posts review comments highlighting issues
```

### Key Differences from Repo-Level Instructions

| Aspect | copilot-instructions.md | copilot-code-review-instructions.md |
|--------|------------------------|-------------------------------------|
| **When used** | Every Copilot Chat interaction | During code review only |
| **Purpose** | Shape code generation | Shape code review feedback |
| **Tone** | "Generate code this way" | "Flag these issues in code" |
| **Scope** | Creation-time rules | Review-time rules |

You can (and should) use **both** files together. The instructions file prevents bad code from being generated. The review file catches anything that slips through.

---

## Exercises

| # | Exercise | Duration | Difficulty |
|---|----------|----------|------------|
| 1 | [Review Setup](exercises/Exercise-1-ReviewSetup.md) | 15 min | Beginner |
| 2 | [Security Review Rules](exercises/Exercise-2-SecurityReview.md) | 20 min | Intermediate |
| 3 | [PR Workflow End-to-End](exercises/Exercise-3-PRWorkflow.md) | 20 min | Advanced |

---

## Demo Walkthrough

### Demo: Copilot Code Review in VS Code

**Step 1: Show a code file with issues**
1. Open `demo/review-samples/vulnerable-code.js`
2. Point out the issues (but don't fix them yet)

**Step 2: Review WITHOUT instructions**
1. Select all code in the file
2. In Copilot Chat, type: *"Review this code for issues"*
3. Observe: Copilot gives a generic review

**Step 3: Add review instructions**
1. Create `.github/copilot-code-review-instructions.md` with security-focused rules
2. Reload VS Code
3. Ask the same review question again
4. Observe: Copilot now focuses on your specific concerns — security, patterns, standards

**Step 4: Show the fixed version**
- Open `demo/review-samples/secure-code.js`
- Compare side by side

---

## Tips for Writing Review Instructions

### Frame rules as "Flag when..." or "Check for..."
```markdown
## What to Check
- Flag any SQL query that uses string concatenation instead of parameterized queries
- Flag any route handler missing authentication middleware
- Check that all API responses follow the standard format
```

### Be specific about severity
```markdown
## Severity Levels
- **CRITICAL (must fix):** Security vulnerabilities, data leaks, SQL injection
- **HIGH (should fix):** Missing error handling, no input validation
- **MEDIUM (recommend):** Style violations, missing tests
- **LOW (nice-to-have):** Naming improvements, comment additions
```

### Include examples of what to flag
```markdown
## Examples of Issues to Flag

### Bad: Hardcoded secret
```js
const API_KEY = "sk-abc123def456";  // ← FLAG THIS
```

### Good: Environment variable
```js
const API_KEY = process.env.API_KEY;  // ← This is correct
```
```

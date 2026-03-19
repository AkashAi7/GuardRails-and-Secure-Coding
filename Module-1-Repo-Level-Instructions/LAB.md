# Module 1: Repo-Level Custom Instructions

## Lab Guide

### Objective
Learn how to create and use `.github/copilot-instructions.md` to enforce coding standards, security guardrails, and framework conventions locally within a repository.

---

## Background

When you place a file at `.github/copilot-instructions.md` in your repository, GitHub Copilot Chat in VS Code automatically reads it and applies those instructions to **every** interaction. This means:

- You don't need to repeat rules in every prompt
- Your entire team gets consistent Copilot behavior
- Security and quality standards are enforced by default

### How It Works

```
Developer asks Copilot a question
        │
        ▼
Copilot reads .github/copilot-instructions.md
        │
        ▼
Instructions are prepended to the system context
        │
        ▼
Copilot generates a response following your rules
```

### Important Notes
- The file must be at exactly `.github/copilot-instructions.md`
- Instructions are included automatically (no opt-in needed per chat)
- Keep instructions concise — overly long files dilute effectiveness
- Use clear, imperative language ("Always use...", "Never use...")
- You can verify it's loaded by asking Copilot: "What custom instructions do you have?"

---

## Exercises

Complete these exercises in order:

| # | Exercise | Duration | Difficulty |
|---|----------|----------|------------|
| 1 | [Basic Setup](exercises/Exercise-1-BasicSetup.md) | 10 min | Beginner |
| 2 | [Security Rules](exercises/Exercise-2-SecurityRules.md) | 15 min | Intermediate |
| 3 | [Style Guide Enforcement](exercises/Exercise-3-StyleGuide.md) | 15 min | Intermediate |
| 4 | [Framework-Specific Rules](exercises/Exercise-4-FrameworkRules.md) | 20 min | Advanced |

---

## Demo Walkthrough

Before starting exercises, the instructor will demonstrate with the [demo app](demo/demo-app/).

### Demo Script

**Step 1: Show Copilot WITHOUT instructions**
1. Open `demo/demo-app/server.js`
2. Ask Copilot Chat: *"Add a /users endpoint that queries the database for users by name"*
3. Observe: Copilot may generate code with SQL injection vulnerabilities, no input validation, etc.

**Step 2: Add the instructions file**
1. Create `.github/copilot-instructions.md` with security rules
2. Reload the window (Ctrl+Shift+P → "Reload Window")
3. Ask the **same question** again
4. Observe: Copilot now uses parameterized queries, adds validation, follows your rules

**Step 3: Show the difference**
- Side-by-side comparison of code generated with and without instructions
- Highlight: security improvements, style consistency, framework adherence

---

## Tips for Writing Effective Instructions

### DO ✓
- Use specific, actionable language
- Group related rules under headers
- Include examples of correct patterns
- Keep the file under ~1500 words for best results
- Test iteratively — add rules, test, refine

### DON'T ✗
- Write vague guidelines ("write good code")
- Include extremely long examples
- Contradict yourself across rules
- Add instructions unrelated to coding

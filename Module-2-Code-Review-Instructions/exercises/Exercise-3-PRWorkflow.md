# Exercise 3: End-to-End PR Review Workflow

## Objective
Simulate a complete Pull Request review workflow: write code using repo-level instructions, then review it using code review instructions — testing both layers working together.

---

## Duration: 20 minutes

---

## Background

In a real workflow, `copilot-instructions.md` shapes code **when it's written**, and `copilot-code-review-instructions.md` catches issues **before it's merged**. This exercise tests both layers working as a safety net.

```
Developer writes code ──► copilot-instructions.md (generation guardrails)
        │
        ▼
Developer opens PR ──► copilot-code-review-instructions.md (review guardrails)
        │
        ▼
Issues flagged & fixed ──► Code merged safely
```

---

## Steps

### Step 1: Ensure BOTH instruction files exist

Verify you have:
- `.github/copilot-instructions.md` (from Module 1)
- `.github/copilot-code-review-instructions.md` (from this module)

If not, create them using the solutions in each module's `solutions/` folder.

### Step 2: Generate a feature using Copilot

Ask Copilot Chat to build a feature:

> **"Create a complete REST API for managing a 'products' resource. Include: routes, controller, repository with database queries, input validation, and error handling. Products have: id, name, description, price, category, createdAt."**

1. Save the generated code into a new file: `demo/review-samples/pr-simulation/product-api.js`
2. **Don't review it yet** — just save it as-is

### Step 3: Intentionally introduce vulnerabilities

Now, manually edit `product-api.js` to introduce these issues (simulating a careless developer):

Add these problems somewhere in the code:

```javascript
// Problem 1: Hardcoded secret
const DB_PASSWORD = "super_secret_123";

// Problem 2: SQL injection
const searchProducts = (name) => {
    return db.query(`SELECT * FROM products WHERE name LIKE '%${name}%'`);
};

// Problem 3: Missing auth check
app.delete('/products/:id', async (req, res) => {
    // Anyone can delete — no authorization check!
    await db.query("DELETE FROM products WHERE id = $1", [req.params.id]);
    res.json({ success: true });
});

// Problem 4: Over-fetching
app.get('/products/:id', async (req, res) => {
    const result = await db.query("SELECT * FROM products WHERE id = $1", [req.params.id]);
    // Returns all fields including internal ones
    res.json(result.rows[0]);
});

// Problem 5: Swallowed error
app.post('/products', async (req, res) => {
    try {
        // ... create product
    } catch (err) {
        // Empty catch — swallows the error silently!
    }
});
```

### Step 4: Run the code review

1. Open the modified `product-api.js`
2. Select all code
3. Ask Copilot:

   > **"Review this code as if it's a Pull Request. Check it against all our review standards."**

4. **Checklist — Copilot should catch:**
   - [ ] **Critical:** Hardcoded DB_PASSWORD
   - [ ] **Critical:** SQL injection in searchProducts
   - [ ] **High:** Missing authorization on DELETE
   - [ ] **High:** Over-fetching sensitive data
   - [ ] **High:** Swallowed error in catch block
   - [ ] Any additional style/quality issues

### Step 5: Fix the issues

Use Copilot to fix each issue:

For each flagged issue, ask:
> **"Fix the [specific issue] in this code"**

Verify each fix:
- [ ] Secret moved to environment variable
- [ ] SQL injection fixed with parameterized query
- [ ] Authorization middleware added to DELETE route
- [ ] Response filtered to only necessary fields
- [ ] Error properly logged and returned

### Step 6: Re-review the fixed code

1. After all fixes, run the review again
2. **Verify:** No critical or high severity issues remain
3. This simulates the "fix and re-request review" PR cycle

### Step 7: Write a PR description

Ask Copilot:
> **"Write a PR description for the changes I just made. Summarize the feature and the security fixes."**

---

## Checkpoint ✓

You have successfully:
- Generated code using repo-level instructions (layer 1)
- Introduced realistic vulnerabilities
- Caught all vulnerabilities using review instructions (layer 2)
- Fixed issues and passed a re-review
- Completed a full PR simulation workflow

---

## Full Workflow Summary

```
┌─────────────────────────────────────────────────────────────┐
│  LAYER 1: Generation Time                                   │
│  .github/copilot-instructions.md                           │
│  → Enforces coding standards when writing code              │
│  → PREVENTS many issues from being created                  │
├─────────────────────────────────────────────────────────────┤
│  LAYER 2: Review Time                                       │
│  .github/copilot-code-review-instructions.md               │
│  → CATCHES issues that slip through generation              │
│  → Enforces security & quality standards before merge       │
├─────────────────────────────────────────────────────────────┤
│  RESULT: Defense in Depth                                   │
│  → Secure, consistent, high-quality code                    │
│  → Automated guardrails at every stage                      │
└─────────────────────────────────────────────────────────────┘
```

---

## Reflection Questions

1. How many of the intentionally introduced bugs did Copilot catch?
2. Were there any it missed? Why do you think that happened?
3. How would you improve the review instructions to catch missed issues?
4. How does this compare to your current code review process?
5. What's the biggest value-add of automated instructions for your team?

---

## Final Deliverable

By the end of this lab, you should have two files ready for your real projects:

1. **`.github/copilot-instructions.md`** — Your team's coding standards, security rules, and framework patterns
2. **`.github/copilot-code-review-instructions.md`** — Your team's review checklist with severity levels and fix guidance

Commit both files to your repository and share with your team!

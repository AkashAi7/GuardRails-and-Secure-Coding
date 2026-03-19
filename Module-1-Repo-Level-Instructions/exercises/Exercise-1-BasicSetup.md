# Exercise 1: Basic Setup — Your First Custom Instructions File

## Objective
Create your first `.github/copilot-instructions.md` file and verify that Copilot picks it up.

---

## Duration: 10 minutes

---

## Steps

### Step 1: Create the instructions file

1. In the root of this lab workspace, create a folder called `.github` (if it doesn't exist)
2. Inside `.github/`, create a file called `copilot-instructions.md`
3. Add the following content:

```markdown
# Project Coding Standards

## Language & Runtime
- This project uses **Node.js 20** with **Express.js**
- Use **ES Modules** (import/export), NOT CommonJS (require)
- Use **JavaScript** (not TypeScript) for this project

## General Rules
- Always use `const` over `let`. Never use `var`.
- Use **async/await** instead of callbacks or raw Promises
- All functions must have JSDoc comments describing parameters and return values
- Use descriptive variable names — no single-letter variables except in loops (i, j, k)

## Error Handling
- Always wrap async route handlers in try/catch blocks
- Return proper HTTP status codes (don't default everything to 500)
- Log errors using `console.error()` with contextual messages
```

### Step 2: Reload VS Code

- Press `Ctrl+Shift+P` → type **"Reload Window"** → select it
- This ensures Copilot picks up the new instructions file

### Step 3: Verify the instructions are loaded

1. Open Copilot Chat (Ctrl+Shift+I or click the Copilot icon)
2. Ask: **"What custom instructions do you have for this project?"**
3. Copilot should mention the rules you defined above

### Step 4: Test the instructions

1. Open the file `../demo/demo-app/server.js`
2. Ask Copilot Chat: **"Add a GET /health endpoint"**
3. **Verify** the generated code:
   - [ ] Uses `import` syntax (not `require`)
   - [ ] Uses `const` (not `let` or `var`)
   - [ ] Uses `async/await`
   - [ ] Has JSDoc comments
   - [ ] Has proper error handling with try/catch

### Step 5: Test with a more complex prompt

Ask Copilot: **"Create a utility function that reads a JSON config file and returns the parsed content"**

**Verify:**
- [ ] Uses ES Module imports (`import fs from 'fs'`)
- [ ] Uses async/await (not callbacks)
- [ ] Has JSDoc comments
- [ ] Uses `const` throughout
- [ ] Has error handling with descriptive error messages

---

## Checkpoint ✓

You have successfully:
- Created a `.github/copilot-instructions.md` file
- Verified Copilot loads the instructions
- Confirmed Copilot follows your rules in code generation

---

## Challenge (Optional)

Add a new rule to your instructions:
```markdown
## API Response Format
- All API responses must follow this structure: `{ success: boolean, data: any, error: string | null }`
- Never return raw data without wrapping it in this format
```

Then ask Copilot to create an endpoint and verify it follows the new response format.

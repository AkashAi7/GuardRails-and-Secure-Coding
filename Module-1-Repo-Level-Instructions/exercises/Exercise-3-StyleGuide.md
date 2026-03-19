# Exercise 3: Coding Style Guide Enforcement

## Objective
Add coding style and consistency rules to your custom instructions so Copilot generates code that matches your team's style guide.

---

## Duration: 15 minutes

---

## Background

Every team has style preferences — naming conventions, file structure, logging patterns, testing approaches. Without instructions, Copilot uses generic patterns. With style instructions, Copilot becomes an extension of your team.

---

## Steps

### Step 1: Add Style Rules

Open `.github/copilot-instructions.md` and **add** the following section:

```markdown
## Naming Conventions
- Files: use **kebab-case** (e.g., `user-service.js`, `auth-middleware.js`)
- Variables & functions: use **camelCase** (e.g., `getUserById`, `isAuthenticated`)
- Constants: use **UPPER_SNAKE_CASE** (e.g., `MAX_RETRY_COUNT`, `DEFAULT_TIMEOUT`)
- Classes: use **PascalCase** (e.g., `UserRepository`, `AuthService`)

## File & Function Structure
- One module per file — don't combine unrelated functions
- Maximum function length: 30 lines. If longer, break into smaller functions
- Export functions at the bottom of the file, not inline
- Order within files: imports → constants → helper functions → main functions → exports

## Logging
- Use structured logging with JSON format
- Always include: timestamp, level, message, and context (requestId, userId)
- Log levels: error (failures), warn (unexpected but handled), info (key events), debug (dev only)
- Example: `logger.info({ message: 'User created', userId: user.id, requestId: req.id })`

## Comments
- Don't add comments that just restate the code
- DO add comments for: business logic reasoning, workarounds, non-obvious decisions
- Use JSDoc for all exported functions
- TODOs must include a ticket number: `// TODO(TICKET-123): description`
```

### Step 2: Test Naming Conventions

1. Ask Copilot: **"Create a service that handles order processing with functions to create, update, and cancel orders"**

2. **Verify:**
   - [ ] File suggestion uses kebab-case (e.g., `order-service.js`)
   - [ ] Functions use camelCase (e.g., `createOrder`, `cancelOrder`)
   - [ ] Any constants use UPPER_SNAKE_CASE
   - [ ] Any classes use PascalCase

### Step 3: Test Function Structure

1. Ask Copilot: **"Create a complex function that validates a user registration form with email, password strength, age verification, terms acceptance, and duplicate checking"**

2. **Verify:**
   - [ ] Code is split into smaller helper functions (not one mega-function)
   - [ ] Each function is under ~30 lines
   - [ ] Functions are ordered logically (helpers before main function)
   - [ ] Exports are at the bottom

### Step 4: Test Logging Style

1. Ask Copilot: **"Add logging to the order service from Step 2"**

2. **Verify:**
   - [ ] Uses structured JSON logging
   - [ ] Includes contextual data (not just plain strings)
   - [ ] Uses appropriate log levels (info for success, error for failures)

### Step 5: Compare With vs Without

1. **Temporarily** rename your instructions file to `copilot-instructions.md.bak`
2. Reload VS Code
3. Ask the same question from Step 2 again
4. Compare the output — note differences in naming, structure, and style
5. **Rename the file back** to `copilot-instructions.md` and reload

---

## Checkpoint ✓

You have successfully:
- Added comprehensive style guide rules
- Verified Copilot follows naming conventions
- Confirmed function structure and logging patterns match your style
- Seen the difference between Copilot with and without instructions

---

## Discussion Questions

1. Which style rules did Copilot follow most consistently?
2. Were there any rules Copilot had trouble following?
3. How would you phrase rules differently to improve compliance?

---

## Challenge (Optional)

Add **testing style** rules:

```markdown
## Testing
- Use the `describe/it` pattern for test organization
- Test file naming: `<module-name>.test.js`
- Each test must have a descriptive name starting with "should"
- Follow AAA pattern: Arrange → Act → Assert (with blank lines between sections)
- Use factory functions for test data — never hardcode test objects inline
```

Ask Copilot to write tests for the order service and verify it follows these rules.

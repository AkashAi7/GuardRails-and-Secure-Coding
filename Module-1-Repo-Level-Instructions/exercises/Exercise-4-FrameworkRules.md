# Exercise 4: Framework-Specific Rules

## Objective
Create framework-specific custom instructions for a real-world project scenario. You'll build a comprehensive instructions file for a Node.js/Express + React full-stack application.

---

## Duration: 20 minutes

---

## Background

Different frameworks have specific best practices. Generic coding rules aren't enough — you need framework-aware instructions. This exercise combines everything you've learned into a production-ready instructions file.

---

## Steps

### Step 1: Create a Full-Stack Instructions File

Replace the contents of `.github/copilot-instructions.md` with the following comprehensive instructions. **Read through each section carefully** — notice how specific and actionable each rule is.

```markdown
# Copilot Instructions — Full-Stack Node.js Application

## Project Overview
This is a full-stack web application using:
- **Backend:** Node.js 20, Express.js 4.x, PostgreSQL with pg driver
- **Frontend:** React 18 with functional components and hooks
- **Auth:** JWT-based authentication with refresh tokens
- **Testing:** Jest + Supertest (backend), React Testing Library (frontend)

## Backend Rules (Express.js)

### Route Organization
- Group routes by resource in separate files under `routes/`
- Use Express Router — never define routes directly on the app object
- Route files: `routes/user-routes.js`, `routes/order-routes.js`
- Apply middleware at the router level, not globally (unless truly global)

### Middleware Pattern
- All middleware must call `next()` or send a response — never leave requests hanging
- Error-handling middleware must have 4 parameters: `(err, req, res, next)`
- Auth middleware should attach `req.user` with `{ id, email, role }`

### Database Access
- Use a connection pool — never create new connections per request
- All queries must use parameterized statements (never string concatenation)
- Wrap database calls in a data access layer (e.g., `repositories/user-repository.js`)
- Always use transactions for multi-step writes

### API Response Format
All responses must follow:
```json
{
  "success": true|false,
  "data": <payload or null>,
  "error": { "code": "ERROR_CODE", "message": "Human-readable message" } | null,
  "meta": { "page": 1, "limit": 20, "total": 100 }  // only for list endpoints
}
```

## Frontend Rules (React)

### Component Patterns
- Use functional components with hooks — never class components
- One component per file. File name matches component name in PascalCase
- Custom hooks go in `hooks/` directory, prefixed with `use` (e.g., `useAuth.js`)
- Keep components under 150 lines — extract sub-components if larger

### State Management
- Use React Context + useReducer for global state (no Redux)
- Local state with useState for component-specific data
- Never store derived data in state — compute it inline or with useMemo

### API Calls
- All API calls go through a centralized `api/` module (never call fetch directly in components)
- Use custom hooks for data fetching: `useQuery`-style pattern
- Always handle loading, error, and success states in UI

## Security Rules (All Code)
- Never hardcode secrets — always use environment variables
- Always validate user input on both client AND server
- Use parameterized SQL queries — never concatenate user input
- Hash passwords with bcrypt (12+ rounds)
- Sanitize all output to prevent XSS
- Use helmet middleware for security headers
- Set secure, httpOnly, sameSite flags on cookies
```

### Step 2: Test Backend Rules

1. Ask Copilot: **"Create a complete CRUD API for a 'products' resource with Express"**

2. **Verify the generated code includes:**
   - [ ] Separate route file using Express Router
   - [ ] Separate repository/data access layer
   - [ ] Parameterized database queries
   - [ ] Standard API response format
   - [ ] Error handling middleware
   - [ ] Auth middleware reference on protected routes

### Step 3: Test Frontend Rules

1. Ask Copilot: **"Create a React component that displays a list of products fetched from the API"**

2. **Verify:**
   - [ ] Functional component with hooks
   - [ ] Uses centralized API module (not raw fetch)
   - [ ] Handles loading, error, and success states
   - [ ] Component name matches filename pattern
   - [ ] No class components

### Step 4: Test Cross-Cutting Concerns

1. Ask Copilot: **"Set up the initial Express app with all necessary middleware"**

2. **Verify:**
   - [ ] Uses helmet for security headers
   - [ ] Configures CORS properly
   - [ ] Sets up error handling middleware with 4 params
   - [ ] Uses environment variables for config
   - [ ] Sets up connection pool (not per-request connections)

### Step 5: Build a Feature End-to-End

1. Ask Copilot: **"Build a complete user authentication flow with login, register, and token refresh — both backend API and React frontend"**

2. This is the ultimate test. **Verify ALL rules are applied** across both backend and frontend code.

---

## Checkpoint ✓

You have successfully:
- Created a comprehensive, framework-specific instructions file
- Verified backend-specific rules (Express patterns, DB access, API format)
- Verified frontend-specific rules (React patterns, state management)
- Tested a complete feature that spans the full stack

---

## Reflection

Answer these questions with your team:

1. How much more consistent is the code compared to Exercise 1's basic instructions?
2. Which rules had the most visible impact on code quality?
3. What rules would you add for YOUR actual project?
4. Is there a risk of instructions becoming too long? How would you manage that?

---

## Final Challenge: Build Your Own

Create a `.github/copilot-instructions.md` for a project you're **actually working on**. Include:

1. Project overview (tech stack, architecture)
2. At least 5 coding style rules
3. At least 5 security rules
4. Framework-specific patterns
5. Testing requirements

Test it with at least 3 different prompts and refine based on results.

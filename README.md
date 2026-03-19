# Lab: GitHub Copilot Custom Instructions

## Overview

This lab teaches you how to use **Custom Instructions** in GitHub Copilot to enforce coding standards, security guardrails, and consistent code review practices across your team.

You will work through two modules:

| Module | Focus | Key File |
|--------|-------|----------|
| **Module 1** | Repo-Level Custom Instructions (Local) | `.github/copilot-instructions.md` |
| **Module 2** | Code Review Custom Instructions | `.github/copilot-code-review-instructions.md` |

---

## Prerequisites

- VS Code with GitHub Copilot & Copilot Chat extensions installed
- GitHub Copilot license (Individual, Business, or Enterprise)
- Basic familiarity with GitHub Copilot Chat

---

## Lab Structure

```
├── Module-1-Repo-Level-Instructions/
│   ├── LAB.md                          # Full lab guide
│   ├── exercises/
│   │   ├── Exercise-1-BasicSetup.md    # Create your first instructions file
│   │   ├── Exercise-2-SecurityRules.md # Add security guardrails
│   │   ├── Exercise-3-StyleGuide.md    # Enforce coding style
│   │   └── Exercise-4-FrameworkRules.md# Framework-specific rules
│   ├── demo/
│   │   └── demo-app/                   # Demo app to test instructions
│   └── solutions/                      # Reference solutions
│
├── Module-2-Code-Review-Instructions/
│   ├── LAB.md                          # Full lab guide
│   ├── exercises/
│   │   ├── Exercise-1-ReviewSetup.md   # Create code review instructions
│   │   ├── Exercise-2-SecurityReview.md# Security-focused review rules
│   │   └── Exercise-3-PRWorkflow.md    # End-to-end PR workflow
│   ├── demo/
│   │   └── review-samples/             # Code samples to review
│   └── solutions/                      # Reference solutions
│
└── README.md                           # This file
```

---

## Quick Start

1. Open this folder in VS Code
2. Start with **Module 1 → LAB.md**
3. Follow the exercises in order
4. Proceed to **Module 2** after completing Module 1

---

## Key Concepts

### What are Custom Instructions?

Custom instructions are markdown files that tell GitHub Copilot **how** to generate code for your project. They act as persistent context that shapes every Copilot response.

### Repo-Level Instructions (`.github/copilot-instructions.md`)
- Automatically included in every Copilot Chat interaction in VS Code
- Scoped to the repository — everyone on the team gets the same rules
- Great for: coding standards, security policies, framework conventions, naming rules

### Code Review Instructions (`.github/copilot-code-review-instructions.md`)
- Used by Copilot when performing code reviews on Pull Requests
- Available on GitHub.com with Copilot Enterprise / Copilot in GitHub
- Great for: review checklists, security checks, compliance requirements

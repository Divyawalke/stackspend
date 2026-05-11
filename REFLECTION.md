# Reflection

## Project Overview

Building StackSpend was a valuable experience in combining frontend engineering, backend APIs, AI integrations, and product thinking into a single MVP.

The project started as a simple AI spend audit concept but gradually evolved into a more complete SaaS-style workflow with:
- public audit sharing
- lead capture
- AI-generated summaries
- transactional emails
- CI/CD pipelines
- production deployment

---

# Key Learnings

## 1. Product Logic Should Be Deterministic

One of the biggest lessons was understanding that AI should not replace core business logic.

Initially, I considered generating recommendations entirely through AI prompts. However, deterministic audit rules produced:
- more believable outputs
- more consistent savings calculations
- easier debugging
- better user trust

AI worked best as a presentation layer for summarization rather than decision-making.

---

# 2. Full-Stack Integration Complexity

This project required coordinating:
- frontend UI
- backend APIs
- database persistence
- external AI APIs
- transactional email systems
- deployment pipelines

Even relatively simple integrations introduced real-world debugging challenges around:
- environment variables
- async flows
- deployment configuration
- CI/CD failures

---

# 3. UX Matters More Than Expected

Small UX improvements significantly changed how “real” the product felt.

Examples:
- loading states
- copy-share feedback
- validation
- persistence across refreshes
- graceful fallback handling

These details improved trust and usability more than additional features would have.

---

# 4. Deployment Is Part of Engineering

Deploying to production exposed issues that did not appear locally:
- ESLint failures
- GitHub Actions configuration problems
- environment variable setup
- routing issues

This reinforced the importance of production testing and CI/CD workflows.

---

# Challenges Faced

## Dynamic Routing
Handling dynamic routes with the latest Next.js versions introduced unexpected issues around route params.

## GitHub Actions
Configuring GitHub Actions correctly required debugging repository structure, branch names, and workflow paths.

## OpenAI Integration
Managing AI responses while ensuring graceful fallback behavior required additional backend handling.

---

# What I Would Improve Next

If given more time, I would add:

- PDF export functionality
- authentication system
- team dashboards
- Stripe billing
- analytics dashboard
- real billing API integrations
- server-side audit persistence
- role-based permissions

---

# Final Thoughts

This project helped me better understand:
- startup product thinking
- rapid MVP iteration
- balancing speed with architecture quality
- designing believable SaaS workflows

It also reinforced the importance of combining:
- engineering
- UX
- business thinking
- deployment discipline

rather than focusing only on frontend implementation.
# Architecture Overview

## System Overview

StackSpend is a full-stack Next.js application designed to audit AI SaaS spending for startups and engineering teams.

The application combines:
- frontend UI
- business audit logic
- AI-generated summaries
- backend APIs
- database persistence
- transactional email workflows

---

# Frontend Architecture

The frontend is built using:
- Next.js App Router
- TypeScript
- Tailwind CSS

Main responsibilities:
- rendering pages
- handling user input
- displaying recommendations
- generating public audit pages

---

# Routes

| Route | Description |
|---|---|
| `/` | Landing page + audit form |
| `/results` | Audit results page |
| `/audit/[id]` | Public shareable audit |
| `/api/summary` | AI summary API |
| `/api/send-email` | Transactional email API |

---

# Audit Engine

The recommendation engine is implemented inside:

```bash
src/lib/audit-engine.ts
```

The engine uses rule-based logic to:
- detect overspending
- recommend cheaper plans
- estimate savings

Example:
- ChatGPT Team plans for small teams trigger downgrade recommendations
- High Claude API spend triggers optimization suggestions

This logic is intentionally deterministic and not AI-generated.

---

# AI Integration

OpenAI is used only for:
- generating concise audit summaries

Implemented in:

```bash
src/lib/ai-summary.ts
```

Fallback handling is included to prevent application crashes if OpenAI fails.

---

# Backend APIs

Next.js Route Handlers are used as backend APIs.

## `/api/summary`
Generates AI-powered summaries.

## `/api/send-email`
Triggers transactional email delivery.

---

# Database

Supabase is used as the backend database.

Main table:
```bash
leads
```

Stored fields:
- email
- company
- role
- team size
- timestamp

---

# Email Infrastructure

Transactional emails are sent using Resend.

Purpose:
- deliver audit confirmations
- simulate startup lead-generation flows

---

# Public Shareable Audits

Each audit generates a unique URL:

```bash
/audit/[id]
```

Audit data is stored locally using browser storage for MVP simplicity.

---

# Persistence Layer

The app uses:
- localStorage for audit persistence
- Supabase for lead persistence

This hybrid approach keeps the MVP lightweight while still demonstrating backend architecture.

---

# CI/CD

GitHub Actions automatically runs:
- ESLint
- Vitest tests

on every push to the master branch.

Deployment is handled through Vercel.

---

# Security & Abuse Prevention

Implemented protections:
- honeypot anti-spam field
- input validation
- graceful fallback handling

---

# Scalability Considerations

Future improvements could include:
- server-side audit persistence
- Redis caching
- real billing API integrations
- authentication
- usage analytics
- Stripe billing

---

# Design Philosophy

The project prioritizes:
- startup-style UX
- fast audit generation
- simple onboarding
- believable SaaS workflows
- lead-generation mechanics

The architecture intentionally balances:
- product realism
- implementation simplicity
- rapid MVP iteration
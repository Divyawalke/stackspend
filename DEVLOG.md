# Development Log

## Day 1 — Project Setup

- Initialized Next.js project with TypeScript and Tailwind CSS
- Configured project structure
- Installed dependencies
- Set up Git repository
- Created initial landing page

### Key Decisions
- Use Next.js App Router
- Use Tailwind for rapid UI iteration
- Keep MVP lightweight and fast

---

# Day 2 — Landing Page & Audit Form

Implemented:
- Hero section
- Feature cards
- Audit input form
- Responsive layout

Added:
- AI tool selector
- spend fields
- plan inputs
- team size fields

### Challenges
- Designing a clean UI quickly
- Structuring reusable form logic

---

# Day 3 — Audit Engine

Built rule-based recommendation engine.

Implemented:
- savings calculations
- downgrade recommendations
- optimization logic

Examples:
- ChatGPT Team downgrade logic
- Cursor Business optimization
- Claude API spend recommendations

### Key Insight
Using deterministic logic produced more believable recommendations than relying entirely on AI.

---

# Day 4 — Results & Dynamic Routes

Implemented:
- `/results` page
- dynamic audit routes
- shareable audit URLs

Features added:
- public audit pages
- copy-share functionality
- monthly + annual savings calculations

### Challenges
- Handling dynamic route params in newer Next.js versions
- Managing audit persistence

---

# Day 5 — AI Integration

Integrated OpenAI API.

Built:
- AI-generated audit summaries
- fallback handling
- summary API route

### Key Learning
AI works best as a presentation layer rather than replacing deterministic financial logic.

---

# Day 6 — Backend & Lead Capture

Integrated:
- Supabase database
- lead capture form
- transactional email flow

Added:
- anti-spam honeypot protection
- validation
- loading states

### Challenges
- configuring environment variables
- debugging deployment issues

---

# Day 7 — Testing, CI/CD & Deployment

Implemented:
- Vitest test suite
- GitHub Actions workflow
- Vercel deployment
- ESLint fixes

Completed:
- final optimization
- production testing
- documentation

### Final Reflection
The project evolved from a simple frontend assignment into a believable SaaS-style MVP with backend integrations and production workflows.
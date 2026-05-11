# StackSpend

AI SaaS Spend Audit Platform built for the Credex Web Development Internship Assignment.

---

## Overview

StackSpend helps startups and teams audit their AI tool subscriptions, detect overspending, and discover optimization opportunities.

Users can:
- analyze AI subscription spending
- generate savings recommendations
- create public shareable audit reports
- receive AI-generated optimization summaries

---

## Features

- AI spend audit form
- Savings recommendations engine
- Public shareable audit pages
- AI-generated optimization summaries
- Lead capture system
- Email notification flow
- GitHub Actions CI/CD pipeline
- Responsive modern UI

---

## Tech Stack

- Next.js 15
- TypeScript
- Tailwind CSS
- OpenAI API
- Supabase
- Resend
- GitHub Actions
- Vercel

---

## Routes

| Route | Purpose |
|---|---|
| `/` | Landing page |
| `/results` | Audit results |
| `/audit/[id]` | Public shareable audit |

---

## Local Development

```bash
npm install
npm run dev
```

---

## Environment Variables

Create `.env.local`

```env
OPENAI_API_KEY=
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
RESEND_API_KEY=
```

---

## Deployment

Deployed using Vercel.

---

## CI/CD

GitHub Actions automatically runs:
- lint checks
- tests
- build verification

---

## Future Improvements

- PDF export
- Team dashboards
- Real billing integrations
- Usage analytics
- Stripe subscriptions

---

## Live Demo

https://stackspend-khsd.vercel.app/

---

## GitHub Repository

https://github.com/Divyawalke/stackspend
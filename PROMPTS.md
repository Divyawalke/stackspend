# AI Prompts

## Overview

OpenAI was used in StackSpend only for:
- generating concise audit summaries
- improving readability of recommendations

Core audit logic and savings calculations remained deterministic and rule-based.

---

# Main Summary Prompt

```txt
You are an AI infrastructure cost consultant.

Analyze these audit recommendations and generate a concise,
professional 100-word summary.

Recommendations:
{{recommendations}}

Requirements:
- Be concise
- Sound like a startup consultant
- Mention overspending patterns
- Mention optimization opportunities
- Keep it under 120 words
```

---

# Why This Prompt Was Chosen

The prompt was intentionally designed to:
- sound professional
- avoid hallucinated savings
- maintain concise output
- feel like a real SaaS recommendation engine

The goal was to make the summaries:
- believable
- startup-oriented
- actionable

rather than overly verbose.

---

# Fallback Handling

If OpenAI fails:
- the application returns a predefined fallback summary
- audit functionality still works
- recommendations remain visible

This prevents:
- broken user flows
- empty results pages
- dependency on external AI availability

---

# AI Usage Philosophy

The project intentionally avoids using AI for:
- direct pricing calculations
- financial guarantees
- core audit logic

Instead:
- deterministic logic handles recommendations
- AI improves presentation and readability

This separation improves:
- reliability
- trustworthiness
- debugging simplicity

---

# Example Generated Output

Example AI summary:

```txt
Your current AI tooling stack shows opportunities for optimization, particularly around enterprise-tier subscriptions that may exceed current team requirements. Smaller collaboration groups appear to be paying for plans designed for larger organizations. Additional savings may also be achieved through workload routing and plan consolidation strategies. Overall, the audit identified several realistic opportunities to reduce recurring AI infrastructure expenses while maintaining productivity.
```

---

# Prompt Design Considerations

The prompt was optimized for:
- low token usage
- concise responses
- professional tone
- startup-oriented language

This helped:
- reduce API costs
- improve response consistency
- keep summaries visually readable

---

# Future Improvements

Potential future prompt improvements:
- company-specific personalization
- industry-aware recommendations
- longer strategic reports
- multilingual support
- richer financial explanations
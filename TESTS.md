# Testing Strategy

## Overview

The StackSpend project includes both:
- automated testing
- manual testing

The goal was to validate:
- audit recommendation logic
- UI flows
- routing behavior
- persistence
- backend integrations

---

# Automated Tests

Vitest was used for unit testing.

Main test coverage focused on:
- audit engine recommendation logic
- savings calculations
- downgrade detection
- optimized stack detection

---

# Audit Engine Test Cases

Implemented test scenarios include:

| Test Case | Expected Result |
|---|---|
| ChatGPT Team with small team | downgrade recommendation |
| Cursor Business with low seat count | optimization recommendation |
| High Claude API spend | savings recommendation |
| Optimized low-cost stack | no recommendations |
| Copilot Enterprise for small team | downgrade suggestion |

---

# Example Logic Tested

```ts
runAudit({
  tool: "ChatGPT",
  plan: "team",
  seats: 2,
})
```

Expected:
- recommend ChatGPT Plus
- estimate monthly savings

---

# Manual Testing

The following manual flows were tested:

## Landing Page
- responsive layout
- form rendering
- button interactions

## Audit Flow
- audit generation
- recommendation rendering
- savings calculations

## Dynamic Routing
- public shareable audit URLs
- audit page rendering
- invalid audit handling

## Persistence
- localStorage restoration
- refresh persistence

## Lead Capture
- email validation
- Supabase insertion
- honeypot spam blocking

## Email Flow
- transactional email trigger
- fallback handling

---

# Accessibility Testing

Basic accessibility validation included:
- semantic HTML structure
- button visibility
- readable color contrast
- keyboard accessibility

Lighthouse accessibility scores were reviewed during testing.

---

# Performance Testing

Lighthouse was used to evaluate:
- performance
- accessibility
- best practices

Target goals:
- Performance > 85
- Accessibility > 90

---

# CI/CD Validation

GitHub Actions automatically runs:
- ESLint checks
- Vitest test suite

on every push to the repository.

This ensured:
- consistent code quality
- automated validation
- deployment confidence

---

# Known Limitations

Current testing limitations:
- no end-to-end browser automation
- no integration test suite
- no server-side persistence testing
- limited mobile device testing

These would be future improvements for a production-scale version.
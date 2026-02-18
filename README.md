# Incident Demo Repo

This repo intentionally contains a bug in pricing logic.

## Scenario
- A recent deploy introduced a regression that **adds** discounts instead of subtracting them.
- Impact: overcharging customers by the discount amount.

## How to reproduce

```bash
npm install
npm test
```

The test will fail until the bug is fixed in `src/pricing.js`.

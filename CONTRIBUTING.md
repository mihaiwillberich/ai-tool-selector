# Contributing

Thanks for helping keep this accurate. Two kinds of contributions are especially welcome.

## Correcting a score

The scores in [`src/products.js`](src/products.js) are an opinionated snapshot and will drift as products ship features. If one is wrong:

1. Edit the relevant `scores` field (0 = N/A, 1 = poor fit, 2 = good fit, 3 = category-leading).
2. Add a one-line rationale in your PR description — ideally with a link (changelog, docs, pricing page).
3. Run `npm test` to confirm the matrix still passes structural checks.

Corrections with a clear rationale are merged quickly.

## Adding a product

1. Append an entry to `PRODUCTS` in [`src/products.js`](src/products.js) with the same shape — every score dimension is required (`npm test` enforces this).
2. Use the product's real homepage as `url`.
3. Keep `tagline` factual and short — describe what it does, don't market it.
4. Open a PR. New products should be real, shipping desktop AI tools.

## Adding or reweighting a question

Questions live in [`src/questions.js`](src/questions.js). Each option's `scores` keys must be dimensions that exist on every product. If you add a new dimension, add it to every product in `products.js` too (the test suite will fail otherwise).

## Ground rules

- **Neutrality:** this is a transparent selector, not a marketing funnel. Scores should reflect reality, including where the maintainers' own product (Jarvis) is weak.
- **No affiliate links.** Product URLs point to official homepages only.
- **Zero runtime dependencies.** Keep it that way — it's part of the point.

## Running locally

```bash
npm test          # scoring + structural tests
npm start         # interactive CLI
```

The web demo is `web/index.html` — open it with any static server (e.g. `npx serve .`).

Run `npm test` locally before merging. It runs both scoring and CLI tests with the active Node version and needs no package install. For releases, repeat on Node 18, 22 and 24. The Test workflow is available on demand in the Actions tab.

# AI Tool Selector

> Answer 6 questions, get a ranked recommendation across 12 desktop AI assistants — ChatGPT, Claude, Jarvis, Raycast, Cursor, Apple Intelligence, Copilot, and more. Library + CLI + embeddable web demo. **Zero dependencies.**

Most "best AI assistant" lists are someone's affiliate ranking. This is a transparent, open scoring engine: every product's capabilities are scored 0–3 across 28 dimensions in [`src/products.js`](src/products.js), the six questions and their weights live in [`src/questions.js`](src/questions.js), and the math is a readable function you can audit in 20 lines. Fork it, change the weights, add a product — the recommendation updates everywhere.

🔗 **Live web version:** [getjarvis.eu/tools/ai-selector](https://www.getjarvis.eu/tools/ai-selector)

## Why this exists

"Which desktop AI assistant should I use?" has no single answer — it depends on your OS, workflow, the shape you want (floating bar vs chat window vs launcher vs IDE), which features matter, your privacy floor, and your budget. This tool makes those trade-offs explicit and scores them instead of hand-waving.

It's also a worked example of a **transparent recommendation engine**: no tracking, no affiliate links, no server. The scores are an opinionated community snapshot (early 2026) — [PRs to correct them are welcome](CONTRIBUTING.md).

## Quick start

### Run the CLI (no install)

```bash
git clone https://github.com/mihaiwillberich/ai-tool-selector.git
cd ai-tool-selector
node bin/cli.js
```

Or non-interactively, passing one answer index per question:

```bash
node bin/cli.js 0 1 0 0 0 1
# → 1. Jarvis  2. Highlight AI  3. Cluely
```

Requires Node.js 18+. Use one-based choices at the prompt and zero-based arguments in scripts. Run `node bin/cli.js --help` for ranges. Invalid or incomplete arguments exit with code 2.

### Use as a library

From the parent of the cloned repository, install the local package into your project.

```bash
npm install ./ai-tool-selector
```

```js
import { recommend, QUESTIONS, PRODUCTS } from 'ai-tool-selector';

// answers = chosen option index per question, in QUESTIONS order
const { best, top } = recommend([0, 1, 0, 0, 0, 1]);

console.log(best.name);          // "Jarvis"
console.log(top.map(p => p.name)); // ["Jarvis", "Highlight AI", "Cluely"]
```

### Embed the web demo

The [`web/index.html`](web/index.html) page imports modules from `src/`. Serve both directories together. From the repository root run `python3 -m http.server 9000 --bind 127.0.0.1` and open http://127.0.0.1:9000/web/.

## How scoring works

For each answered question, every product earns `option.weight × product.score[dimension]`. Totals are summed across all six questions; the highest totals win.

```js
import { scoreProducts, QUESTIONS } from 'ai-tool-selector';
import { PRODUCTS } from 'ai-tool-selector/products';

const ranked = scoreProducts([0, 1, 0, 0, 0, 1], PRODUCTS);
// → [{ ...product, total, breakdown }, ...] sorted best-first
```

`breakdown` shows exactly which dimensions contributed, so a recommendation is never a black box.

## The questions

1. Which OS do you use most? (macOS / Windows / Linux / mix)
2. What's your primary workflow? (code, PM, sales, support, design, marketing, writing+research, meetings, study)
3. How do you want the AI to live? (floating bar / chat window / launcher / voice-first / in-IDE)
4. Which feature matters most? (screen awareness / memory / connectors / voice / on-device)
5. What's your privacy floor? (EU-hosted / on-device / standard cloud / no preference)
6. What's your budget? (free / under $15 / $15–30 / $30+)

## The 12 products scored

Jarvis · ChatGPT Desktop · Claude Desktop · Apple Intelligence · Cluely · Highlight AI · Raycast AI · Cursor · SuperWhisper · Mistral Le Chat · Granola · Microsoft Copilot

Each is scored on OS support, 9 workflow fits, 4 feature axes, 4 privacy axes, 3 budget tiers, and 5 form-factor shapes. See [`src/products.js`](src/products.js) for the full matrix.

## API

| Export | Description |
| --- | --- |
| `recommend(answers, { top = 3, products })` | Returns `{ best, top, all }`. |
| `scoreProducts(answers, products)` | Lower-level: every product with `total` + `breakdown`, sorted. |
| `QUESTIONS` | The six questions with options and per-option weights. |
| `PRODUCTS` / `PRODUCT_BY_SLUG` | The product matrix. |
| `encodeAnswers` / `decodeAnswers` | Serialize answer state for shareable URLs (`"0-1-0-0-0-1"`). |

## Tests

```bash
npm test
```

Zero-dependency assertions covering scoring, edge cases, and the matrix's structural integrity.

## Contributing

Scores are opinionated and will drift as products ship features. If a score is wrong or a product is missing, please [open a PR](CONTRIBUTING.md) — corrections with a one-line rationale are merged quickly.

## License

[MIT](LICENSE) — fork it, embed it, rebrand it. Maintained by the team behind [Jarvis](https://www.getjarvis.eu), the screen-aware desktop AI assistant.

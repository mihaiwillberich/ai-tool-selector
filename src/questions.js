/**
 * AI Selector — questions + scoring
 * ─────────────────────────────────
 * Six questions. Each option carries a `scores` object that adds points
 * to matching product score dimensions defined in products.js.
 *
 * Scoring: for each answered question, every product gets
 * `option.weight * product.scores[dimension]` added to its total.
 * Highest total wins; the top N are returned as recommendations.
 *
 * Adding a question: append to QUESTIONS with a unique `id`, 2-9 options,
 * and each option's `scores: { dimensionName: weight }`. The dimension
 * name must exist in every PRODUCTS[].scores entry.
 */
export const QUESTIONS = [
  {
    id: 'os',
    text: 'Which operating system do you use most?',
    options: [
      { label: 'macOS', scores: { mac: 4 } },
      { label: 'Windows', scores: { windows: 4 } },
      { label: 'Linux', scores: { linux: 4 } },
      { label: 'Mix of all three', scores: { mac: 2, windows: 2, linux: 2 } },
    ],
  },
  {
    id: 'workflow',
    text: "What's your primary workflow?",
    options: [
      { label: 'Writing code', scores: { dev: 3, ideOnly: 2 } },
      { label: 'Product management — Linear/Notion/Slack/Figma', scores: { pm: 3 } },
      { label: 'Sales calls + CRM admin', scores: { sales: 3, meetings: 1 } },
      { label: 'Customer support — Zendesk/Intercom/email', scores: { support: 3 } },
      { label: 'Design — Figma/Adobe + brand work', scores: { design: 3 } },
      { label: 'Marketing — content/social/analytics', scores: { marketing: 3 } },
      { label: 'Writing and research — long-form docs', scores: { writing: 3, research: 3 } },
      { label: 'Meetings + note-taking primarily', scores: { meetings: 3 } },
      { label: 'Studying — notes/PDFs/lectures', scores: { study: 3 } },
    ],
  },
  {
    id: 'shape',
    text: 'How do you want the AI to live?',
    options: [
      { label: 'A floating bar on top of any app', scores: { floatingBar: 3, screenAware: 2 } },
      { label: 'A chat window I open when I need it', scores: { chatWindow: 3 } },
      { label: 'A launcher I press a hotkey to invoke', scores: { launcher: 3 } },
      { label: 'A voice-first dictation tool', scores: { voiceFirst: 3, voiceMode: 2 } },
      { label: 'Inside my IDE while I code', scores: { ideOnly: 3, dev: 1 } },
    ],
  },
  {
    id: 'features',
    text: 'Which of these matters most to you?',
    options: [
      { label: "Screen awareness (AI sees what I'm looking at)", scores: { screenAware: 3 } },
      { label: 'Memory across sessions', scores: { memory: 3 } },
      { label: 'Connects to 20+ apps I use', scores: { connectors: 3 } },
      { label: 'Voice mode for hands-free use', scores: { voiceMode: 3 } },
      { label: 'On-device processing (no cloud)', scores: { onDevice: 3 } },
    ],
  },
  {
    id: 'privacy',
    text: "What's your privacy floor?",
    options: [
      { label: 'EU-hosted with no training on my data', scores: { privacyEU: 3, noTraining: 2 } },
      { label: 'On-device / local-only — nothing leaves my machine', scores: { onDevice: 3 } },
      { label: 'Standard cloud privacy (US-hosted is fine)', scores: { privacyUS: 2 } },
      { label: "Doesn't matter to me", scores: {} },
    ],
  },
  {
    id: 'budget',
    text: "What's your monthly budget?",
    options: [
      { label: 'Free only — no card', scores: { free: 3 } },
      { label: 'Under $15/month', scores: { lowPaid: 3, free: 1 } },
      { label: '$15-30/month', scores: { lowPaid: 2 } },
      { label: "$30+/month okay if it's worth it", scores: { highPaid: 3 } },
    ],
  },
];

/**
 * scoreProducts(answers, products)
 *
 * Given an array of selected option indices (one per question, in
 * QUESTIONS order) and the products matrix, returns each product with a
 * `total` score sorted descending plus a per-dimension `breakdown`.
 *
 * @param {Array<number|null>} answers selected option index per question
 * @param {Array<object>} products the PRODUCTS matrix
 * @returns {Array<object>} products with { total, breakdown }, sorted desc
 */
export function scoreProducts(answers, products) {
  return products
    .map((product) => {
      let total = 0;
      const breakdown = {};
      answers.forEach((answerIdx, qIdx) => {
        const question = QUESTIONS[qIdx];
        if (!question || answerIdx == null) return;
        const option = question.options[answerIdx];
        if (!option) return;
        Object.entries(option.scores).forEach(([dim, weight]) => {
          const productScore = product.scores[dim] ?? 0;
          const contribution = weight * productScore;
          total += contribution;
          breakdown[dim] = (breakdown[dim] || 0) + contribution;
        });
      });
      return { ...product, total, breakdown };
    })
    .sort((a, b) => b.total - a.total);
}

/**
 * Encode/decode answer state for shareable URLs.
 *   encodeAnswers([0, 2, 1, 3, 0, 2]) → "0-2-1-3-0-2"
 *   decodeAnswers("0-2-1-3-0-2") → [0, 2, 1, 3, 0, 2]
 * Invalid characters decode to null so a tampered string degrades gracefully.
 */
export function encodeAnswers(answers) {
  return answers.map((a) => (a == null ? 'x' : String(a))).join('-');
}

export function decodeAnswers(encoded) {
  if (!encoded) return [];
  return encoded.split('-').map((part, index) => {
    const n = Number(part);
    return /^\d+$/.test(part) && n < QUESTIONS[index]?.options.length ? n : null;
  });
}

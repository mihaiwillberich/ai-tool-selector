/**
 * AI Selector — product matrix
 * ────────────────────────────
 * Source-of-truth feature matrix for 12 desktop AI assistants. Numeric
 * scores are 0-3:
 *
 *   0 = not supported / not applicable
 *   1 = poor fit (works but compromised)
 *   2 = good fit
 *   3 = excellent fit / category-leading
 *
 * The selector scores each product per-question, then sums weighted to
 * pick the top recommendations. To add a product, append an entry with
 * the same shape. Every score field is required.
 *
 * Scores are an opinionated snapshot (early 2026) maintained by the
 * community — PRs to correct them are welcome. They are NOT vendor-
 * supplied marketing claims. See CONTRIBUTING.md.
 */
export const PRODUCTS = [
  {
    slug: 'jarvis',
    name: 'Jarvis',
    tagline: 'Screen-aware desktop AI assistant with 30+ connectors',
    url: 'https://www.getjarvis.eu',
    pricingNote: 'Free signup credit · $10/month after',
    scores: {
      mac: 3, windows: 3, linux: 2,
      meetings: 1, dev: 2, design: 2, writing: 2, research: 2,
      pm: 3, sales: 3, support: 3, marketing: 2, study: 2,
      screenAware: 3, voiceMode: 2, memory: 3, connectors: 3,
      privacyEU: 3, privacyUS: 0, onDevice: 0, noTraining: 3,
      free: 2, lowPaid: 3, highPaid: 1,
      floatingBar: 3, chatWindow: 1, launcher: 1, voiceFirst: 1, ideOnly: 0,
    },
  },
  {
    slug: 'chatgpt',
    name: 'ChatGPT Desktop',
    tagline: "OpenAI's desktop chat app",
    url: 'https://openai.com/chatgpt/download/',
    pricingNote: 'Free · Plus $20/mo · Pro $200/mo',
    scores: {
      mac: 3, windows: 3, linux: 0,
      meetings: 1, dev: 2, design: 1, writing: 3, research: 3,
      pm: 2, sales: 1, support: 1, marketing: 2, study: 3,
      screenAware: 1, voiceMode: 3, memory: 2, connectors: 1,
      privacyEU: 1, privacyUS: 3, onDevice: 0, noTraining: 1,
      free: 3, lowPaid: 2, highPaid: 2,
      floatingBar: 0, chatWindow: 3, launcher: 0, voiceFirst: 1, ideOnly: 0,
    },
  },
  {
    slug: 'claude',
    name: 'Claude Desktop',
    tagline: "Anthropic's desktop chat app",
    url: 'https://claude.ai/download',
    pricingNote: 'Free · Pro $20/mo · Max $200/mo',
    scores: {
      mac: 3, windows: 3, linux: 0,
      meetings: 1, dev: 3, design: 1, writing: 3, research: 3,
      pm: 2, sales: 1, support: 1, marketing: 2, study: 3,
      screenAware: 1, voiceMode: 1, memory: 1, connectors: 2,
      privacyEU: 1, privacyUS: 3, onDevice: 0, noTraining: 3,
      free: 3, lowPaid: 2, highPaid: 2,
      floatingBar: 0, chatWindow: 3, launcher: 0, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'apple-intelligence',
    name: 'Apple Intelligence',
    tagline: 'Built-in macOS AI with on-device processing',
    url: 'https://www.apple.com/apple-intelligence/',
    pricingNote: 'Free (built into macOS Sequoia+)',
    scores: {
      mac: 3, windows: 0, linux: 0,
      meetings: 1, dev: 0, design: 1, writing: 2, research: 1,
      pm: 1, sales: 0, support: 0, marketing: 0, study: 1,
      screenAware: 2, voiceMode: 2, memory: 1, connectors: 1,
      privacyEU: 3, privacyUS: 3, onDevice: 3, noTraining: 3,
      free: 3, lowPaid: 0, highPaid: 0,
      floatingBar: 0, chatWindow: 1, launcher: 1, voiceFirst: 1, ideOnly: 0,
    },
  },
  {
    slug: 'cluely',
    name: 'Cluely',
    tagline: 'Always-on real-time overlay for meetings/interviews',
    url: 'https://cluely.com',
    pricingNote: '$20/mo · Pro $40/mo',
    scores: {
      mac: 3, windows: 3, linux: 0,
      meetings: 3, dev: 1, design: 0, writing: 1, research: 1,
      pm: 1, sales: 3, support: 0, marketing: 0, study: 0,
      screenAware: 3, voiceMode: 3, memory: 1, connectors: 0,
      privacyEU: 0, privacyUS: 2, onDevice: 0, noTraining: 1,
      free: 0, lowPaid: 2, highPaid: 2,
      floatingBar: 2, chatWindow: 0, launcher: 0, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'highlight',
    name: 'Highlight AI',
    tagline: 'Always-listening floating bar with screen + audio context',
    url: 'https://highlightai.com',
    pricingNote: 'Free · Pro $20/mo',
    scores: {
      mac: 3, windows: 3, linux: 0,
      meetings: 2, dev: 1, design: 1, writing: 2, research: 2,
      pm: 2, sales: 2, support: 1, marketing: 1, study: 1,
      screenAware: 3, voiceMode: 2, memory: 2, connectors: 1,
      privacyEU: 0, privacyUS: 2, onDevice: 0, noTraining: 2,
      free: 3, lowPaid: 2, highPaid: 0,
      floatingBar: 3, chatWindow: 0, launcher: 0, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'raycast',
    name: 'Raycast AI',
    tagline: 'Mac launcher with AI add-on',
    url: 'https://raycast.com',
    pricingNote: 'Free · Pro $8/mo · AI $10/mo',
    scores: {
      mac: 3, windows: 1, linux: 0,
      meetings: 0, dev: 3, design: 1, writing: 2, research: 1,
      pm: 1, sales: 0, support: 0, marketing: 1, study: 1,
      screenAware: 0, voiceMode: 0, memory: 1, connectors: 2,
      privacyEU: 1, privacyUS: 2, onDevice: 1, noTraining: 1,
      free: 3, lowPaid: 3, highPaid: 0,
      floatingBar: 0, chatWindow: 0, launcher: 3, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'cursor',
    name: 'Cursor',
    tagline: 'AI-powered IDE built on VS Code',
    url: 'https://cursor.com',
    pricingNote: 'Free · Pro $20/mo · Business $40/mo',
    scores: {
      mac: 3, windows: 3, linux: 3,
      meetings: 0, dev: 3, design: 0, writing: 1, research: 1,
      pm: 0, sales: 0, support: 0, marketing: 0, study: 0,
      screenAware: 0, voiceMode: 0, memory: 2, connectors: 0,
      privacyEU: 1, privacyUS: 2, onDevice: 0, noTraining: 2,
      free: 3, lowPaid: 2, highPaid: 1,
      floatingBar: 0, chatWindow: 0, launcher: 0, voiceFirst: 0, ideOnly: 3,
    },
  },
  {
    slug: 'superwhisper',
    name: 'SuperWhisper',
    tagline: 'Best-in-class Mac voice dictation',
    url: 'https://superwhisper.com',
    pricingNote: 'Free · Pro $8.49/mo · Lifetime $149',
    scores: {
      mac: 3, windows: 0, linux: 0,
      meetings: 0, dev: 1, design: 0, writing: 3, research: 1,
      pm: 0, sales: 0, support: 0, marketing: 1, study: 1,
      screenAware: 0, voiceMode: 3, memory: 0, connectors: 0,
      privacyEU: 2, privacyUS: 2, onDevice: 3, noTraining: 3,
      free: 3, lowPaid: 3, highPaid: 0,
      floatingBar: 0, chatWindow: 0, launcher: 0, voiceFirst: 3, ideOnly: 0,
    },
  },
  {
    slug: 'mistral',
    name: 'Mistral Le Chat',
    tagline: 'EU-hosted chat from French AI lab',
    url: 'https://chat.mistral.ai',
    pricingNote: 'Free · Pro €14.99/mo · Team €25/seat',
    scores: {
      mac: 2, windows: 2, linux: 2,
      meetings: 0, dev: 2, design: 1, writing: 3, research: 3,
      pm: 1, sales: 0, support: 0, marketing: 2, study: 3,
      screenAware: 0, voiceMode: 1, memory: 1, connectors: 1,
      privacyEU: 3, privacyUS: 0, onDevice: 0, noTraining: 3,
      free: 3, lowPaid: 2, highPaid: 1,
      floatingBar: 0, chatWindow: 3, launcher: 0, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'granola',
    name: 'Granola',
    tagline: 'Meeting-first AI note taker',
    url: 'https://granola.ai',
    pricingNote: 'Free · Pro $14/mo · Team $14/seat',
    scores: {
      mac: 3, windows: 2, linux: 0,
      meetings: 3, dev: 0, design: 0, writing: 1, research: 1,
      pm: 2, sales: 2, support: 2, marketing: 1, study: 1,
      screenAware: 0, voiceMode: 2, memory: 1, connectors: 2,
      privacyEU: 1, privacyUS: 2, onDevice: 0, noTraining: 2,
      free: 3, lowPaid: 2, highPaid: 0,
      floatingBar: 0, chatWindow: 0, launcher: 0, voiceFirst: 0, ideOnly: 0,
    },
  },
  {
    slug: 'copilot',
    name: 'Microsoft Copilot',
    tagline: 'Windows-native AI integrated with Microsoft 365',
    url: 'https://copilot.microsoft.com',
    pricingNote: 'Free · Pro $20/mo · M365 Copilot $30/seat',
    scores: {
      mac: 1, windows: 3, linux: 0,
      meetings: 2, dev: 2, design: 1, writing: 3, research: 2,
      pm: 2, sales: 1, support: 1, marketing: 2, study: 2,
      screenAware: 2, voiceMode: 2, memory: 1, connectors: 2,
      privacyEU: 2, privacyUS: 3, onDevice: 0, noTraining: 2,
      free: 3, lowPaid: 2, highPaid: 1,
      floatingBar: 1, chatWindow: 2, launcher: 1, voiceFirst: 0, ideOnly: 0,
    },
  },
];

export const PRODUCT_BY_SLUG = Object.fromEntries(PRODUCTS.map((p) => [p.slug, p]));

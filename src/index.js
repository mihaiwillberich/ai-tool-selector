/**
 * ai-tool-selector — public API
 *
 *   import { recommend, QUESTIONS, PRODUCTS } from 'ai-tool-selector';
 *
 *   const result = recommend([0, 1, 0, 0, 0, 1]); // answer indices per question
 *   result.top      // → [{ name, total, ... }, ...] best matches first
 *   result.best     // → result.top[0]
 */
export { PRODUCTS, PRODUCT_BY_SLUG } from './products.js';
export { QUESTIONS, scoreProducts, encodeAnswers, decodeAnswers } from './questions.js';

import { PRODUCTS } from './products.js';
import { QUESTIONS, scoreProducts } from './questions.js';

/**
 * recommend(answers, opts) — convenience wrapper around scoreProducts.
 *
 * @param {Array<number|null>} answers option index per question, in QUESTIONS order
 * @param {object} [opts]
 * @param {number} [opts.top=3] how many recommendations to return
 * @param {Array<object>} [opts.products=PRODUCTS] custom product matrix
 * @returns {{ best: object, top: object[], all: object[] }}
 */
export function recommend(answers, { top = 3, products = PRODUCTS } = {}) {
  if (!Array.isArray(answers)) {
    throw new TypeError('recommend(answers): answers must be an array of option indices');
  }
  const ranked = scoreProducts(answers, products);
  return {
    best: ranked[0] || null,
    top: ranked.slice(0, top),
    all: ranked,
  };
}

export { QUESTIONS as questions };

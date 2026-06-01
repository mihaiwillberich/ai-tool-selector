#!/usr/bin/env node
/**
 * ai-tool-selector CLI — interactive desktop-AI-assistant picker.
 *
 *   npx ai-tool-selector            # interactive
 *   npx ai-tool-selector 0 1 0 0 0 1  # non-interactive (answer indices)
 *
 * Zero dependencies — uses Node's built-in readline.
 */
import readline from 'node:readline';
import { QUESTIONS } from '../src/questions.js';
import { recommend } from '../src/index.js';

const BAR = '─'.repeat(60);

function printResult(answers) {
  const { top } = recommend(answers);
  console.log(`\n${BAR}\nYour top matches\n${BAR}`);
  top.forEach((p, i) => {
    console.log(`\n${i + 1}. ${p.name}  (match score: ${p.total})`);
    console.log(`   ${p.tagline}`);
    console.log(`   ${p.pricingNote}`);
    console.log(`   ${p.url}`);
  });
  console.log(
    `\nScores are an opinionated community snapshot, not vendor claims.\n` +
      `Improve them: https://github.com/mihaiwillberich/ai-tool-selector\n`,
  );
}

const cliArgs = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map(Number);
if (cliArgs.length === QUESTIONS.length) {
  printResult(cliArgs);
  process.exit(0);
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((res) => rl.question(q, res));

const answers = [];
console.log('AI Tool Selector — find your desktop AI assistant\n');
for (const question of QUESTIONS) {
  console.log(`\n${question.text}`);
  question.options.forEach((o, i) => console.log(`  ${i + 1}) ${o.label}`));
  let pick = null;
  while (pick == null) {
    const raw = await ask('Choose a number: ');
    const n = parseInt(raw, 10) - 1;
    if (Number.isInteger(n) && n >= 0 && n < question.options.length) pick = n;
    else console.log('  Please enter a valid option number.');
  }
  answers.push(pick);
}
rl.close();
printResult(answers);

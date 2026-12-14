#!/usr/bin/env node
/**
 * ai-tool-selector CLI — interactive desktop-AI-assistant picker.
 *
 *   node bin/cli.js            # interactive
 *   node bin/cli.js 0 1 0 0 0 1  # non-interactive (answer indices)
 *
 * Zero dependencies — uses Node's built-in readline.
 */
import readline from 'node:readline';
import { QUESTIONS, decodeAnswers } from '../src/questions.js';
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

const args = process.argv.slice(2);
const usage = 'Usage: ai-tool-selector [' +
  QUESTIONS.map(q => '0..' + (q.options.length - 1)).join(' ') + ']';

if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
  console.log(usage);
  console.log('Use zero-based indices or omit all arguments for interactive mode.');
} else if (args.length) {
  const answers = decodeAnswers(args.join('-'));
  if (args.length !== QUESTIONS.length || answers.length !== QUESTIONS.length ||
      answers.includes(null)) {
    console.error(usage);
    process.exitCode = 2;
  } else {
    printResult(answers);
  }
} else {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  const lines = rl[Symbol.asyncIterator]();
  const answers = [];
  console.log('AI Tool Selector — find your desktop AI assistant');
  try {
    for (const question of QUESTIONS) {
      console.log('\n' + question.text);
      question.options.forEach((o, i) => console.log(`  ${i + 1}) ${o.label}`));
      while (true) {
        process.stdout.write('Choose a number: ');
        const { value, done } = await lines.next();
        if (done) {
          console.error('Incomplete answers.');
          process.exitCode = 2;
          break;
        }
        const raw = value.trim();
        const n = Number(raw);
        if (/^\d+$/.test(raw) && n >= 1 && n <= question.options.length) {
          answers.push(n - 1);
          break;
        }
        console.log('  Please enter a valid option number.');
      }
      if (process.exitCode) break;
    }
  } finally {
    rl.close();
  }
  if (answers.length === QUESTIONS.length) printResult(answers);
}

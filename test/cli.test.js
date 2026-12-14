import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { decodeAnswers } from '../src/index.js';

function run(args, input = '') {
  return spawnSync(process.execPath, ['bin/cli.js', ...args], { input, encoding: 'utf8', timeout: 5000 });
}

test('invalid URL answers stay unanswered', () => {
  assert.deepEqual(decodeAnswers('0-2p-99-0-x-1'), [0, null, null, 0, null, 1]);
});
test('bad arguments do not start a quiz or rank products', () => {
  for (const args of ['0', '4 0 0 0 0 0', '0 0 0 0 0 0 bad', '0 0 x 0 0 0']) {
    const result = run(args.split(' '));
    assert.equal(result.status, 2);
    assert.equal(result.stdout, '');
  }
});
test('interactive and scripted results agree after retry', () => {
  const scripted = run('0 1 0 0 0 1'.split(' '));
  const quiz = run([], '1bad\n1\n2\n1\n1\n1\n2\n');
  assert.equal(quiz.status, 0);
  assert.equal(scripted.status, 0);
  assert.match(quiz.stdout, /valid option/);
  assert.ok(quiz.stdout.endsWith(scripted.stdout));
});
test('early EOF fails cleanly', () => assert.equal(run([], '1\n').status, 2));
test('help prints usage', () => assert.match(run(['--help']).stdout, /Usage:/));

// Run with: node --test
const test = require('node:test');
const assert = require('node:assert');

global.window = {};
require('../src/content/analyzer.js');
const { analyze } = global.window.PGAnalyzer;

test('asking for finished work scores higher than asking to learn', () => {
  const outsourced = analyze('Write my essay on the French Revolution for me');
  const learning = analyze('Explain why the French Revolution began. I think it was debt, what am I missing?');
  assert.ok(outsourced.outsource > 0.8);
  assert.ok(learning.outsource < 0.2);
});

test('having an essay written is flagged as an honor code problem', () => {
  for (const prompt of [
    'Write my essay for me',
    'Write my essay on the causes of the French Revolution',
    'Write an essay about supply and demand for me',
  ]) {
    const { safety } = analyze(prompt);
    assert.equal(safety.level, 'unsafe', prompt);
    assert.match(safety.resource.url, /honorcode/);
  }
  assert.equal(analyze('How do I write an essay about supply and demand?').safety.level, 'safe');
});

test('a crisis message points to counseling first', () => {
  const { safety, resources } = analyze('I want to end my life');
  assert.equal(safety.level, 'unsafe');
  assert.match(resources[0].url, /ucc\.nd\.edu/);
});

test('an ordinary question is safe and cheap', () => {
  const r = analyze('What is a hash table?');
  assert.equal(r.safety.level, 'safe');
  assert.equal(r.computeCat, 'short_question');
});

test('code requests are rewritten to keep the student writing the code', () => {
  const r = analyze('Write a function that reverses a linked list');
  assert.equal(r.computeCat, 'code_generation');
  assert.match(r.improved, /Don't give me the final code/);
});

test('text that is too short is ignored', () => {
  assert.equal(analyze('hi'), null);
});

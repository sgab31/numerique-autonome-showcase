import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateRules } from './src/engine/rules.ts';

const ids = answers => evaluateRules(answers).map(x => x.alert.rule_id);
test('no alert is triggered by an empty answer set (not a valid full diagnosis)', () => assert.deepEqual(ids({}), []));
test('single point of failure combines three conditions', () => {
  assert.deepEqual(ids({Q3:'q3_3',Q6:'q6_3',Q15:'q15_3'}), ['R2']);
  assert.deepEqual(ids({Q3:'q3_3',Q6:'q6_3'}), []);
});
test('untested backup differs from missing independent copy', () => {
  assert.deepEqual(ids({Q9:'q9_1',Q14:'q14_3'}), ['R4']);
  assert.deepEqual(ids({Q9:'q9_4'}), ['R3']);
});
test('provider concentration alone does not trigger a rule', () => {
  assert.deepEqual(ids({Q23:'q23_3'}), []);
  assert.ok(ids({Q23:'q23_3',Q20:'q20_4',Q9:'q9_4'}).includes('R8'));
});
test('repeatable ordering and unique rule identifiers', () => {
  const x = {Q1:'q1_3', Q9:'q9_4', Q26:'q26_4', Q27:'q27_4'};
  assert.deepEqual(ids(x), ['R1','R3','R10']);
  assert.deepEqual(evaluateRules(x), evaluateRules(x));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { checkCardOnly } from '../scripts/assert-card-only.mjs';

const bill = { kind: 'mcp-card', tool: 'show_bill', resourceUri: 'ui://cicada-guide/bill-workspace-v36.html' };
const search = { kind: 'mcp-card', tool: 'search_bills', resourceUri: 'ui://cicada-guide/bill-results-v28.html' };
const empty = { surfaces: [], commentary: [], finalText: '' };
test('a Cicada search followed by the requested workspace passes', () => {
  assert.deepEqual(checkCardOnly({ ...empty, surfaces: [search, bill] }, 'show_bill'), []);
});
test('strict mode rejects a visible search prelude to an exact bill', () => {
  assert.deepEqual(checkCardOnly({ ...empty, surfaces: [bill] }, 'show_bill', { single: true }), []);
  assert.ok(checkCardOnly({ ...empty, surfaces: [search, bill] }, 'show_bill', { single: true }).includes('Expected exactly one result surface'));
});
test('a card plus a generated source panel and narration fails', () => {
  const turn = { surfaces: [search, bill, { kind: 'generated-pdf-panel' }], commentary: ['Looking this up'], finalText: 'Here are the sources.' };
  const failures = checkCardOnly(turn, 'show_bill');
  assert.ok(failures.includes('Unexpected UI outside Cicada Guide'));
  assert.ok(failures.includes('Assistant commentary was visible'));
  assert.ok(failures.includes('Assistant final text was visible'));
});
test('mentioning a workspace is not equivalent to opening one', () => {
  const turn = { ...empty, finalText: 'Workspace opened.' };
  assert.ok(checkCardOnly(turn, 'show_bill').includes('Missing expected Cicada card: show_bill'));
});
test('a similarly named MCP card from another app fails', () => {
  const turn = { ...empty, surfaces: [{ ...bill, resourceUri: 'ui://another-app/bill.html' }] };
  assert.equal(checkCardOnly(turn, 'show_bill').length, 2);
});

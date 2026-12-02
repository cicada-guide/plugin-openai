import test from 'node:test';
import assert from 'node:assert/strict';
import { checkSource, checkFiles } from '../scripts/check.mjs';
const { files } = checkSource();
const mutated = (path, fn) => ({ ...files, [path]: Buffer.from(fn(Buffer.from(files[path]).toString('utf8'))) });
test('reports the release version and whether the demo URL is present', () => {
  const manifest = JSON.parse(files['plugin.json']);
  const setDemo = url => mutated('plugin.json', text => {
    const plugin = JSON.parse(text);
    plugin.extensions['com.openai'].review.demo_recording_url = url;
    return JSON.stringify(plugin);
  });
  const withoutDemo = checkFiles(setDemo(undefined));
  assert.deepEqual(withoutDemo.failures, []);
  assert.equal(withoutDemo.version, manifest.version);
  assert.deepEqual(withoutDemo.submissionGaps, ['demo_recording_url']);
  const withDemo = checkFiles(setDemo('https://example.com/review/demo'));
  assert.deepEqual(withDemo.failures, []);
  assert.deepEqual(withDemo.submissionGaps, []);
});

test('rejects an archive-unsafe release version', () => {
  const changed = mutated('plugin.json', text => {
    const plugin = JSON.parse(text);
    plugin.version = '../0.1.1';
    return JSON.stringify(plugin);
  });
  assert(checkFiles(changed).failures.includes('Expected a numeric major.minor.patch release version'));
});

test('rejects missing, unsafe or unpackaged onboarding entrypoints', () => {
  for (const onboarding of [undefined, '../setup/SKILL.md', './skills/missing/SKILL.md', './README.md']) {
    assert(checkFiles(mutated('plugin.json', text => {
      const plugin = JSON.parse(text);
      plugin.extensions['com.openai'].onboardingSkill = onboarding;
      return JSON.stringify(plugin);
    })).failures.length);
  }
});
test('rejects archive traversal and hidden compatibility manifests', () => {
  for (const name of ['../secret', '.app.json', '.codex-plugin/plugin.json', 'assets/../../secret']) assert(checkFiles({ ...files, [name]: Buffer.from('{}') }).failures.length);
});
test('rejects app bindings and wrong transport', () => {
  assert(checkFiles(mutated('plugin.json', s => { const x=JSON.parse(s); x.extensions['com.openai'].apps='./.app.json'; return JSON.stringify(x); })).failures.length);
  assert(checkFiles(mutated('mcp.json', s => s.replace('streamable-http', 'http'))).failures.length);
});
test('requires mixed OAuth with CIMD and rejects credentials in the extension', () => {
  for (const auth of [
    undefined, { type: 'none' }, { type: 'mixed' }, { type: 'mixed', client: { mode: 'dcr' } },
    { type: 'mixed', client: { mode: 'cimd', clientId: 'unexpected-client' } },
    { type: 'mixed', client: { mode: 'cimd' }, clientSecret: 'not-a-real-secret' },
  ]) {
    const changed = mutated('mcp.json', s => {
      const x = JSON.parse(s);
      x.mcpServers['guide-public'].extensions['com.openai'].auth = auth;
      return JSON.stringify(x);
    });
    assert(checkFiles(changed).failures.length);
  }
});
test('rejects stale host instructions, broken links and invalid frontmatter', () => {
  const p='skills/get-legislation/SKILL.md';
  for(const suffix of ['\n${CLAUDE_PLUGIN_ROOT}', '\n[missing](references/missing.md)']) assert(checkFiles(mutated(p,s=>s+suffix)).failures.length);
  assert(checkFiles(mutated(p,s=>s.replace('name: get-legislation','name: wrong'))).failures.length);
});
test('rejects oversized listing subtitle and missing review cases', () => {
  assert(checkFiles(mutated('plugin.json',s=>{const x=JSON.parse(s);x.extensions['com.openai'].interface.shortDescription='x'.repeat(31);return JSON.stringify(x);})).failures.length);
  assert(checkFiles(mutated('plugin.json',s=>{const x=JSON.parse(s);x.extensions['com.openai'].review.test_cases.positive.pop();return JSON.stringify(x);})).failures.length);
});

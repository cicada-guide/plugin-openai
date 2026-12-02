import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const { url: endpoint } = JSON.parse(readFileSync(new URL('../mcp.json', import.meta.url))).mcpServers['guide-public'];
const accessToken = process.env.MCP_OAUTH_ACCESS_TOKEN?.trim();
let id = 0, session;
const evidence = { checkedAt: new Date().toISOString(), endpoint, calls: [] };
async function rpc(method, params, { token = accessToken, expectedStatus } = {}) {
  const request = { jsonrpc: '2.0', method, ...(params ? { params } : {}), ...(method.startsWith('notifications/') ? {} : { id: ++id }) };
  const res = await fetch(endpoint, { method: 'POST', redirect: 'error', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', 'MCP-Protocol-Version': '2025-06-18', ...(session ? { 'mcp-session-id': session } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) }, body: JSON.stringify(request), signal: AbortSignal.timeout(30000) });
  session = res.headers.get('mcp-session-id') ?? session;
  const body = await res.text();
  if (expectedStatus === res.status) return res.headers;
  if (expectedStatus) throw new Error(`${method}: expected HTTP ${expectedStatus}, received ${res.status}`);
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status}: ${body.slice(0, 300)}`);
  if (!body.trim()) return;
  const messages = body.trim().startsWith('{') ? [JSON.parse(body)] : body.split(/\r?\n\r?\n/).map(e => e.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).trimStart()).join('\n')).filter(Boolean).map(JSON.parse);
  const answer = messages.find(m => m.id === request.id);
  if (answer?.error) throw new Error(JSON.stringify(answer.error));
  if (!answer) throw new Error(`No answer for ${method}`);
  evidence.calls.push({ method, params, result: answer.result });
  return answer.result;
}
async function checkConnection() {
  await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'cicada-guide-public-package-check', version: '0.1.0' } });
  await rpc('notifications/initialized');
  const { tools } = await rpc('tools/list');
  const { resources } = await rpc('resources/list');
  const toolsByName = new Map(tools.map(tool => [tool.name, tool]));
  const cardTools = ['search_bills', 'show_bill', 'show_official', 'show_person_record', 'show_status'];
  const requiredTools = [
    ...cardTools, 'list_states', 'list_sessions', 'get_bill', 'get_bill_dossier',
    'get_documents', 'get_latest_bill_document', 'read_pdf_bytes', 'get_person', 'search_people',
    'get_rollcalls', 'get_rollcall_breakdown', 'get_votes', 'get_person_votes',
  ];
  const missingTools = requiredTools.filter(name => !toolsByName.has(name));
  if (missingTools.length) throw new Error(`Missing required tools: ${missingTools.join(', ')}`);
  const resourceUris = new Set(resources.map(resource => resource.uri));
  for (const name of cardTools) {
    if (!resourceUris.has(toolsByName.get(name)._meta?.ui?.resourceUri)) throw new Error(`${name}: card resource missing`);
  }
  for (const t of tools) for (const hint of ['readOnlyHint', 'openWorldHint', 'destructiveHint']) if (typeof t.annotations?.[hint] !== 'boolean') throw new Error(`${t.name}: missing ${hint}`);
  const call = async (name, args = {}) => {
    const schema = toolsByName.get(name).inputSchema;
    if (schema.properties.context) args.context = 'The researcher verifies public state legislative records and checks scoped lookup behavior before preparing a public research plugin package.';
    if (schema.properties.llm_model) args.llm_model = 'unknown';
    const result = await rpc('tools/call', { name, arguments: args });
    if (result.isError || result.content?.some(c => /^Error:|^MCP error/.test(c.text ?? ''))) throw new Error(`${name}: ${JSON.stringify(result).slice(0, 400)}`);
    return result.structuredContent ?? result;
  };
  const publicStatuses = [
    { kind: 'clarification', message: 'Which state would you like to research?' },
    { kind: 'unsupported', message: 'Cicada Guide does not rank legislators or predict votes. You can review recorded votes or sponsorship.' },
  ];
  for (const expectedCard of publicStatuses) {
    const { structuredContent: status } = await rpc('tools/call', { name: 'show_status', arguments: expectedCard }, { token: null });
    if (status?.kind !== expectedCard.kind || status.message !== expectedCard.message) {
      throw new Error(`Unexpected public ${expectedCard.kind} status card payload`);
    }
  }
  const challenge = await rpc('tools/call', { name: 'list_states', arguments: {} }, { token: null, expectedStatus: 401 });
  const resource = new URL(endpoint);
  const metadataUrl = new URL(`/.well-known/oauth-protected-resource${resource.pathname}`, resource.origin);
  if (/resource_metadata="([^"]+)"/.exec(challenge.get('www-authenticate'))?.[1] !== metadataUrl.href) throw new Error('Unexpected OAuth challenge');
  const metadata = await fetch(metadataUrl, { redirect: 'error', signal: AbortSignal.timeout(10000) });
  const { resource: advertisedResource, authorization_servers: issuers } = await metadata.json();
  if (!metadata.ok || advertisedResource !== endpoint || !issuers?.includes('https://clerk.cicada.guide')) throw new Error('Unexpected Clerk resource metadata');
  evidence.discovery = { toolNames: tools.map(t => t.name), resources: resources.map(r => r.uri) };
  if (!accessToken) return 'public-only';

  for (const r of resources) await rpc('resources/read', { uri: r.uri });
  const states = await call('list_states', { response_format: 'json' });
  const state = states.items.find(s => s.name === 'Alabama');
  if (!state) throw new Error('Alabama unavailable');
  const sessions = await call('list_sessions', { division_id: state.id, name: '2026', response_format: 'json' });
  const sessionRecord = sessions.items.find(s => /2026.*Regular|Regular.*2026/i.test(s.name));
  if (!sessionRecord) throw new Error('2026 Regular Session unavailable');
  const bills = await call('search_bills', { bill: 'HB591', division_id: state.id, session_id: sessionRecord.id, response_format: 'json' });
  if (bills.items.length !== 1) throw new Error('Expected one scoped HB591');
  const bill = bills.items[0];
  console.log('Bill:', bill.id, bill.bill_number ?? bill.bill ?? bill.title);
  await call('get_bill', { id: bill.id, response_format: 'json' });
  await call('get_bill_dossier', { bill_id: bill.id, response_format: 'json' });
  await call('get_documents', { bill_id: bill.id, response_format: 'json' });
  const document = await call('get_latest_bill_document', { bill_id: bill.id, response_format: 'json' });
  console.log('Document envelope:', JSON.stringify(document).slice(0, 250));
  const rollcalls = await call('get_rollcalls', { bill_id: bill.id, response_format: 'json' });
  if (rollcalls.items.length) await call('get_rollcall_breakdown', { rollcall_id: rollcalls.items[0].id });
  await call('show_bill', { id: bill.id, headline: bill.title.slice(0, 120), summary: 'The record identifies this measure as ' + bill.title + '. This protocol check has not interpreted its provisions or established its present legal status.' });
  const people = await call('search_people', { name: 'Rex Reynolds', response_format: 'json' });
  if (people.items.length !== 1) throw new Error('Person lookup ambiguous');
  const person = people.items[0];
  await call('get_person', { id: person.id, response_format: 'json' });
  await call('show_official', { id: person.id });
  await call('show_person_record', { id: person.id });
  await call('get_person_votes', { people_id: person.id, latest: true, response_format: 'json' });
  const missing = await call('search_bills', { bill: 'HB999999', division_id: state.id, session_id: sessionRecord.id, response_format: 'json' });
  if (missing.items.length) throw new Error('Unexpected nonexistent bill');
  evidence.smoke = { billId: bill.id, personId: person.id, sessionId: sessionRecord.id, note: 'Protocol/data smoke only; no ChatGPT skill execution or rendering established.' };
  return 'passed';
}

try {
  evidence.status = await checkConnection();
} catch (error) { evidence.status = 'failed'; evidence.error = error.message; process.exitCode = 1; }
finally {
  if (accessToken && evidence.status === 'passed') {
    mkdirSync('docs/evidence', { recursive: true });
    writeFileSync('docs/evidence/live-oauth.json', JSON.stringify(evidence, null, 2) + '\n');
  }
  console.log(evidence.status, evidence.error ?? (accessToken ? '' : 'Protected research requires MCP_OAUTH_ACCESS_TOKEN.'));
}

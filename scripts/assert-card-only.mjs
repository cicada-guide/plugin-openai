import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// Normalize from the visible ChatGPT turn (not the assistant's description of it).
// surfaces contains one item per visible result surface. Host chrome (loading,
 // menu, attribution) is not assistant commentary or a result surface.
const knownCards = new Set(['search_bills', 'show_bill', 'show_person_record', 'show_official', 'show_status']);
export function checkCardOnly(turn, expectedCard, { single = false } = {}) {
  if (!knownCards.has(expectedCard)) throw new Error('Unrecognized expected Cicada card');
  if (!turn || !Array.isArray(turn.surfaces) || !Array.isArray(turn.commentary) ||
      turn.commentary.some((text) => typeof text !== 'string') || typeof turn.finalText !== 'string') {
    throw new Error('Capture must contain observed surfaces, commentary[], and finalText');
  }

  const failures = [];
  const isCicada = (surface) => surface?.kind === 'mcp-card' &&
    typeof surface.resourceUri === 'string' && surface.resourceUri.startsWith('ui://cicada-guide/') &&
    knownCards.has(surface.tool);
  if (single && turn.surfaces.length !== 1) failures.push('Expected exactly one result surface');
  if (turn.surfaces.some((surface) => !isCicada(surface))) failures.push('Unexpected UI outside Cicada Guide');
  if (!turn.surfaces.some((surface) => isCicada(surface) && surface.tool === expectedCard)) {
    failures.push('Missing expected Cicada card: ' + expectedCard);
  } else if (turn.surfaces.at(-1)?.tool !== expectedCard) {
    failures.push('The requested Cicada card was not the last surface');
  }
  if (turn.commentary.some((text) => text.trim())) failures.push('Assistant commentary was visible');
  if (turn.finalText.trim()) failures.push('Assistant final text was visible');
  return failures;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [, , file, expectedCard, mode] = process.argv;
  if (!file || !expectedCard || (mode && mode !== '--single')) throw new Error('Usage: node scripts/assert-card-only.mjs CAPTURE.json EXPECTED_TOOL [--single]');
  const failures = checkCardOnly(JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')), expectedCard, { single: mode === '--single' });
  if (failures.length) {
    console.error(failures.join('\n'));
    process.exitCode = 1;
  } else {
    console.log('Card-only presentation passed: ' + expectedCard);
  }
}

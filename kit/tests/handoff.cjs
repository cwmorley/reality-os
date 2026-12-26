// Run with node kit/tests/handoff.cjs. No dependencies or personal notes required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/../../' + file, 'utf8').replace(/\r\n/g, '\n');

// Keep one handoff protocol, with each kit's own approval rules at the end.
function handoffRules(vault, approval) {
  const sections = read(vault + '/AGENTS.md').split(/^## Project handoffs$/m);
  assert.equal(sections.length, 2, vault + ' needs one Project handoffs section');
  const paragraphs = sections[1].split(/^## /m)[0].trim().split(/\n\n+/);
  assert.match(paragraphs.pop(), approval);
  return paragraphs.join('\n\n');
}
const rules = handoffRules('kit/HQ', /Changing notes/i);
assert.equal(rules, handoffRules('starter/vault', /rule 2/i));
assert.match(rules, /Personal controls/i);
const workflows = read('kit/HQ/_AI Context/Workflows.md').split('\n');
const card = read('kit/HQ/00 Dashboard/Cheat Card.md');
const prompts = read('starter/vault/Prompts.md').split('\n');
for (const command of ['Log it', 'Catch me up', 'What does this change?']) {
  assert.ok(rules.includes(command), 'Missing rule for ' + command);
  assert.ok(workflows.includes('## ' + command), 'Missing HQ workflow for ' + command);
  assert.ok(card.includes(command), 'Missing HQ shortcut for ' + command);
  assert.ok(prompts.some(line => line.startsWith('> ' + command)), 'Missing starter prompt for ' + command);
}

const labels = {
  source: 'Source', holds: 'Still holds', flight: 'In flight', depends: 'Depends on',
  changed: 'Changed since', next: 'Next', revisit: 'Revisit when'
};
for (const file of ['kit/HQ/99 Templates/Project Template.md', 'starter/vault/Templates/Project.md']) {
  const log = read(file).split(/^## Log$/m)[1];
  assert.ok(log, 'Missing Log in ' + file);
  for (const label of Object.values(labels)) assert.ok(log.includes(label), file + ' needs ' + label);
}

const html = read('kit/HQ/Handoff.html');
const policy = html.match(/<meta\b[^>]*http-equiv="Content-Security-Policy"[^>]*content="([^"]+)"/i);
assert.ok(policy, 'Keep the offline content security policy');
const directives = policy[1].split(';').map(rule => rule.trim());
for (const directive of ['default-src', 'base-uri', 'form-action']) {
  assert.ok(directives.includes(directive + " 'none'"), 'Block external access with ' + directive);
}
// If present, connect-src overrides the default-src fallback.
for (const rule of directives) if (/^connect-src\b/i.test(rule)) assert.equal(rule, "connect-src 'none'");
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).join('\n');
assert.doesNotMatch(html, /<script\b[^>]*\bsrc\s*=/i);
assert.doesNotMatch(scripts, /\b(?:fetch|XMLHttpRequest|WebSocket|EventSource|sendBeacon|localStorage|sessionStorage|indexedDB|innerHTML|document\.write|eval)\b/);

// Exercise the page's actual logic without a browser, clock or access to any notes.
const logic = html.match(/<script id="logic">([\s\S]*?)<\/script>/);
assert.ok(logic, 'Missing embedded handoff logic');
const {viewFor, formatCheckpoint} = vm.runInNewContext(logic[1] + '\n;({viewFor, formatCheckpoint})');

function answer(stage, evidence) {
  const {title, lines, next} = viewFor(stage, evidence);
  assert.match(title, /\S/);
  assert.match(next, /\S/);
  const facts = Object.fromEntries(lines);
  if (stage !== 'log' && evidence === 'missing') {
    assert.match(facts['At the checkpoint'], /Monday.*approved.*Thursday.*proposal/i);
    assert.match(facts.Gap, /original.*unavailable/i);
    assert.doesNotMatch(lines.flat().join(' '), /\.md|still holds/i);
  } else {
    assert.match(facts['Still holds'], /Monday.*approved.*Decisions\.md/i);
    assert.match(facts['In flight'], /Thursday.*propos.*Plan\.md/i);
  }
  return [title, ...lines.flat(), next].join('\n');
}

// Later evidence cannot change what was known at the checkpoint.
const checkpoint = answer('log', 'missing');
assert.match(checkpoint, /assum.*delivery.*includ.*Estimate\.md/i);
assert.doesNotMatch(checkpoint, /10:24|printing only/i);
for (const evidence of ['correction', 'confirmed']) {
  assert.equal(answer('log', evidence), checkpoint);
}
for (const stage of ['catch', 'impact']) {
  const correction = answer(stage, 'correction');
  assert.match(correction, /10:24.*printing only/i);
  assert.match(correction, /delivery.*extra/i);
  const confirmed = answer(stage, 'confirmed');
  assert.match(confirmed, /10:24.*delivery.*includ/i);
  assert.doesNotMatch(confirmed, /printing only|reprice|recheck the estimate/i);
  const missing = answer(stage, 'missing');
  assert.match(missing, /10:00/);
  assert.match(missing, /unverified|unknown|no later source/i);
  assert.doesNotMatch(missing, /10:24|printing only|confirms delivery|reprice/i);
}
assert.match(answer('impact', 'correction'), /(?:recheck|reprice).*estimate/i);
assert.match(answer('impact', 'confirmed'), /delivery assumption holds.*other costs were not checked/is);

const stamp = '2026-12-26T13:14';
const heading = '### 2026-12-26 13:14 · Checkpoint\n';
assert.equal(formatCheckpoint('', {source: 'Brief'}), '');
assert.equal(formatCheckpoint(stamp, {}), '');
assert.equal(formatCheckpoint(stamp, {source: '  ', next: '\r\n', claim: 'example only'}), '');
for (const [key, label] of Object.entries(labels)) {
  const entry = formatCheckpoint(stamp, {description: 'example only', [key]: '  A\r\nB  '});
  assert.equal(entry, heading + '- ' + label + ': A B', 'Only the filled field belongs in the draft');
}
assert.equal(formatCheckpoint(stamp, {next: 'Ask Sam', holds: ' ', source: 'Brief §2'}),
  heading + '- Source: Brief §2\n- Next: Ask Sam');
assert.equal(formatCheckpoint(stamp, {source: '[[Draft]]\n- Next: <tag>'}),
  heading + '- Source: \\[\\[Draft\\]\\] - Next: \\<tag\\>', 'Pasted markup stays in one plain list item');

console.log('Handoff checks passed for both kits, all nine example views and checkpoint formatting.');

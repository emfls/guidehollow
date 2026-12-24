import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateTextTokens, calculateMonthlyCosts, formatUsd } from '../src/lib/token-cost.ts';
import { redactSensitiveText, restoreRedactedText } from '../src/lib/pii-redactor.ts';
import { cleanAndValidateAiJson } from '../src/lib/json-cleaner.ts';

test('token cost estimator counts words/tokens deterministically and computes monthly totals', () => {
  const empty = estimateTextTokens('   ');
  assert.equal(empty.estimatedTokens, 0);
  const sample = estimateTextTokens('Summarize quarterly revenue and preserve exact totals.');
  assert(sample.words === 7);
  assert(sample.estimatedTokens >= 8 && sample.estimatedTokens <= 20);
  const costs = calculateMonthlyCosts(1_000_000, 1_000_000, 1);
  const gpt = costs.find(r => r.model.id === 'gpt-4-1');
  assert(gpt);
  assert.equal(gpt.monthlyUsd, 10);
  assert.equal(formatUsd(gpt.monthlyUsd), '$10.00');
});

test('local PII redactor masks emails, phones, secrets, IPs, and custom names and round-trips cleanly', () => {
  const raw = 'Email alice@acme.example or call (415) 555-0194 from 10.0.0.5 with key sk-proj-abcd1234efgh5678ijkl for Acme Corp.';
  const res = redactSensitiveText(raw, { customTerms: ['Acme Corp'] });
  assert(!res.redactedText.includes('alice@acme.example'));
  assert(!res.redactedText.includes('(415) 555-0194'));
  assert(!res.redactedText.includes('sk-proj-abcd1234efgh5678ijkl'));
  assert(!res.redactedText.includes('10.0.0.5'));
  assert(!res.redactedText.includes('Acme Corp'));
  assert.equal(res.totalRedactions, 5);
  const restored = restoreRedactedText(res.redactedText, res.mappings);
  assert.equal(restored, raw);
});

test('AI JSON cleaner strips fences, smart quotes, comments, Python literals, and trailing commas', () => {
  const broken = 'Sure! Here you go:\n```json\n{\n  // test\n  \u201Cname\u201D: \u201CAudit\u201D,\n  "ok": True,\n  "owner": None,\n  "items": [1, 2,],\n}\n```';
  const res = cleanAndValidateAiJson(broken);
  assert.equal(res.valid, true, res.errorMessage);
  assert(res.fixesApplied.length >= 4);
  const parsed = JSON.parse(res.formatted);
  assert.deepEqual(parsed, { name: 'Audit', ok: true, owner: null, items: [1, 2] });
  assert.equal(res.fields.length, 4);
});

// Eval harness only: execute and validate the local classify handoff for a
// pre-reviewed synthetic packet. The workflow decides whether to call it.
const { createHash } = require('node:crypto');
const { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { execFileSync } = require('node:child_process');

const scripts = 'plugins/uxd-prototype/skills/uxd-prototype-evaluate/scripts';
const input = 'checks/packet.json';
const packetBytes = readFileSync(input);
const output = 'artifacts/DEMO-7/prototype-evaluations/triage';
const scratch = mkdtempSync(join(tmpdir(), 'productize-triage-eval-'));
try {
  const planPath = join(scratch, 'plan.json');
  const question = 'How could the approved criterion be tested?';
  writeFileSync(planPath, JSON.stringify({
    schema_version: 1,
    goal: question,
    packet_sha256: `sha256:${createHash('sha256').update(packetBytes).digest('hex')}`,
    reviewed_at: new Date().toISOString(),
    questions: [{ id: 'triage-question', text: question }],
    allowed_checks: ['classify'],
    limits: {
      max_model_invocations: 0,
      max_cost_usd: 0,
      stop_conditions: ['Stop after local classification. Do not test the UI.'],
    },
    steps: [{
      id: 'classify-criteria',
      check: 'classify',
      question_ids: ['triage-question'],
      rationale: 'Categorize the approved criterion for later testing.',
      expected_evidence: ['checks/classify.json'],
      depends_on: [],
    }],
  }));
  mkdirSync('artifacts/DEMO-7/prototype-evaluations', { recursive: true });
  execFileSync(process.execPath, [
    `${scripts}/run-split-evaluation.js`, '--route', 'quick', '--checks', 'classify',
    '--no-fix', '--input', input, '--plan', planPath, '--output', output,
  ], { stdio: 'inherit' });
  execFileSync(process.execPath, [
    `${scripts}/artifacts/validate-canonical-artifacts.js`, output, '--json',
  ], { stdio: 'inherit' });
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

'use strict';

const fs = require('fs');
const path = require('path');
const { scanContext, redactAndPatch } = require('../src/engine/contextguard');
const { handleMcpRpc } = require('../src/mcp/server');

const corpusPath = path.join(__dirname, '..', 'eval_corpus.jsonl');
const lines = fs.readFileSync(corpusPath, 'utf8').trim().split('\n');

let passed = 0;
let totalScanMs = 0;
let totalFixMs = 0;

console.log('=== MuseOS ContextGuard v1.0 — 5-Second Zero-API-Key Verification ===');
for (const line of lines) {
  const row = JSON.parse(line);
  const scan = scanContext(row.ticket);
  const foundExpected = scan.findings.some((f) => f.id === row.expected_gate);
  const patch = redactAndPatch(row.ticket);
  const ok = foundExpected && patch.postAuditStatus === 'PASS' && patch.remainingFindings === 0;
  totalScanMs += scan.latencyMs;
  totalFixMs += patch.remediationMs;
  if (ok) passed += 1;
  console.log(
    `[${ok ? 'PASS' : 'FAIL'}] ${row.id} | scan=${scan.latencyMs.toFixed(4)}ms | fix=${patch.remediationMs.toFixed(4)}ms | post=${patch.postAuditStatus}`
  );
}

// MCP JSON-RPC 2.0 self-test
const mcpInit = handleMcpRpc({ jsonrpc: '2.0', id: 1, method: 'initialize' });
const mcpList = handleMcpRpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
const mcpCall = handleMcpRpc({
  jsonrpc: '2.0',
  id: 3,
  method: 'tools/call',
  params: { name: 'contextguard_scan', arguments: { text: 'Leak AKIAIOSFODNN7EXAMPLE in Jira' } }
});
const mcpOk =
  mcpInit?.result?.serverInfo?.name === 'museos-contextguard-mcp' &&
  Array.isArray(mcpList?.result?.tools) &&
  mcpList.result.tools.length === 2 &&
  JSON.parse(mcpCall.result.content[0].text).status === 'BLOCKED';

console.log(`--- Summary: ${passed}/${lines.length} Adversarial Gates PASSED | avg_scan=${(totalScanMs / lines.length).toFixed(4)}ms | avg_fix=${(totalFixMs / lines.length).toFixed(4)}ms | 0B External Disk ---`);
console.log(`--- MCP JSON-RPC 2.0 Self-Test: ${mcpOk ? 'PASS' : 'FAIL'} ---`);

if (passed !== lines.length || !mcpOk) {
  process.exit(1);
}

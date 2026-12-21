import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Box, Button, Heading, Inline, Lozenge, SectionMessage, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [report, setReport] = useState(null);
  const [patching, setPatching] = useState(false);
  const [patchMessage, setPatchMessage] = useState('');

  const runAudit = async () => {
    const res = await invoke('scanCurrentIssue');
    setReport(res);
  };

  useEffect(() => {
    runAudit();
  }, []);

  const handleAutoRedact = async () => {
    setPatching(true);
    setPatchMessage('');
    const res = await invoke('redactCurrentIssue');
    setPatching(false);
    if (res?.ok) {
      setPatchMessage(`Sanitized ${res.appliedGates.length} gate(s) in ${res.remediationMs}ms — Post-Audit: ${res.postAuditStatus}`);
      await runAudit();
    }
  };

  if (!report) {
    return <Text>Running sub-millisecond MuseOS ContextGuard audit...</Text>;
  }

  const isSafe = report.status === 'PASS';

  return (
    <Stack space="space.200">
      <Inline spread="space-between" alignBlock="center">
        <Heading as="h3">MuseOS ContextGuard — 16-Gate Firewall</Heading>
        <Lozenge appearance={isSafe ? 'success' : 'removed'}>
          {isSafe ? 'SAFE TO SHIP (PASS)' : `BLOCKED (${report.findingsCount} RISKS)`}
        </Lozenge>
      </Inline>

      <Inline space="space.200">
        <Lozenge appearance="inprogress">Scan: {report.latencyMs} ms</Lozenge>
        <Lozenge appearance="success">External Disk: 0B (Runs on Atlassian)</Lozenge>
        <Lozenge appearance="default">Gates Checked: {report.gatesChecked}/16</Lozenge>
      </Inline>

      {patchMessage ? (
        <SectionMessage appearance="confirmation">
          <Text>{patchMessage}</Text>
        </SectionMessage>
      ) : null}

      {isSafe ? (
        <SectionMessage appearance="confirmation" title="Zero Leaks Detected">
          <Text>No API keys, HIPAA/PII identifiers, or unsafe code sinks were found in this Jira issue.</Text>
        </SectionMessage>
      ) : (
        <SectionMessage appearance="error" title="Sensitive Context Detected Before Ship">
          <Stack space="space.100">
            {report.findings.map((f) => (
              <Text key={f.id}>
                [{f.id} · {f.severity}] {f.name} (matches: {f.count})
              </Text>
            ))}
          </Stack>
        </SectionMessage>
      )}

      <Box>
        <Inline space="space.100">
          <Button appearance="default" onClick={runAudit}>Re-Scan (&lt;1ms)</Button>
          {!isSafe ? (
            <Button appearance="primary" isDisabled={patching} onClick={handleAutoRedact}>
              {patching ? 'Sanitizing...' : 'Auto-Redact & Patch Description'}
            </Button>
          ) : null}
        </Inline>
      </Box>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

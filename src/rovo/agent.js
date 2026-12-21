const { scanContext, redactAndPatch } = require('../engine/contextguard');

exports.rovoScanHandler = async (payload) => {
  const text = payload?.text || payload?.contextText || '';
  const report = scanContext(text);
  return {
    verdict: report.status,
    summary:
      report.status === 'PASS'
        ? `SAFE TO SHIP: 0 security or PII/HIPAA risks found across ${report.gatesChecked} deterministic gates in ${report.latencyMs}ms (0B external egress).`
        : `BLOCKED BEFORE SHIP: Detected ${report.findingsCount} risk class(es) in ${report.latencyMs}ms: ${report.findings.map((f) => `${f.id} (${f.name})`).join(', ')}.`,
    telemetry: report
  };
};

exports.rovoRedactHandler = async (payload) => {
  const text = payload?.text || payload?.contextText || '';
  const result = redactAndPatch(text);
  return {
    status: result.postAuditStatus,
    appliedGates: result.appliedGates,
    remediationMs: result.remediationMs,
    sanitizedText: result.sanitizedText,
    externalBytesWritten: 0
  };
};

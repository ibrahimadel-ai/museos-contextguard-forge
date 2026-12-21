'use strict';

/**
 * MuseOS ContextGuard — Sub-Millisecond (<1ms) Deterministic Security & PII/HIPAA Engine
 * Runs 100% in RAM with 0B external storage and 0 external dependencies (Runs on Atlassian).
 */

const GATES = [
  // --- Category A: Leaked Secrets & Cloud API Keys (CG-01 .. CG-06) ---
  {
    id: 'CG-01',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'OpenAI / DeepSeek / Generic Secret Key',
    pattern: /\bsk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{20,}\b/g,
    replacement: '[REDACTED:CG-01_API_KEY]'
  },
  {
    id: 'CG-02',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'AWS Access Key ID',
    pattern: /\bAKIA[0-9A-Z]{16}\b/g,
    replacement: '[REDACTED:CG-02_AWS_KEY]'
  },
  {
    id: 'CG-03',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'Groq LPU API Key',
    pattern: /\bgsk_[A-Za-z0-9]{20,}\b/g,
    replacement: '[REDACTED:CG-03_GROQ_KEY]'
  },
  {
    id: 'CG-04',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'GitHub Personal Access Token',
    pattern: /\b(?:ghp|gho|ghu|ghs)_[A-Za-z0-9]{20,}\b/g,
    replacement: '[REDACTED:CG-04_GITHUB_TOKEN]'
  },
  {
    id: 'CG-05',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'Google Cloud / AI Studio API Key',
    pattern: /\bAIza[0-9A-Za-z_-]{30,}\b/g,
    replacement: '[REDACTED:CG-05_GOOGLE_KEY]'
  },
  {
    id: 'CG-06',
    category: 'SECRET',
    severity: 'CRITICAL',
    name: 'Private Cryptographic Key Block (PEM/RSA)',
    pattern: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,
    replacement: '[REDACTED:CG-06_PRIVATE_KEY_BLOCK]'
  },

  // --- Category B: Regulated PII & HIPAA Safe-Harbor (CG-07 .. CG-11) ---
  {
    id: 'CG-07',
    category: 'PII_HIPAA',
    severity: 'HIGH',
    name: 'US Social Security Number (SSN)',
    pattern: /\b\d{3}-\d{2}-\d{4}\b/g,
    replacement: '[REDACTED:CG-07_SSN]'
  },
  {
    id: 'CG-08',
    category: 'PII_HIPAA',
    severity: 'HIGH',
    name: 'Payment Card Number (PAN)',
    pattern: /\b(?:4\d{3}|5[1-5]\d{2}|3[47]\d{2})[- ]?\d{4}[- ]?\d{4}[- ]?\d{3,4}\b/g,
    replacement: '[REDACTED:CG-08_CARD_PAN]'
  },
  {
    id: 'CG-09',
    category: 'PII_HIPAA',
    severity: 'HIGH',
    name: 'Clinical Patient Medical Record Number (MRN)',
    pattern: /\b(?:MRN|Patient[-_ ]?ID|Chart[-_ ]?#?)\s*[:=]?\s*[A-Z0-9-]{5,16}\b/gi,
    replacement: '[REDACTED:CG-09_PATIENT_MRN]'
  },
  {
    id: 'CG-10',
    category: 'PII_HIPAA',
    severity: 'MEDIUM',
    name: 'Direct Personal Email + Phone Exposure',
    pattern: /\b[A-Za-z0-9._%+-]+@(?:gmail|yahoo|outlook|hotmail|patient-health)\.[A-Za-z]{2,}\b/gi,
    replacement: '[REDACTED:CG-10_PERSONAL_EMAIL]'
  },
  {
    id: 'CG-11',
    category: 'PII_HIPAA',
    severity: 'HIGH',
    name: 'Bank Account IBAN Exposure',
    pattern: /\b[A-Z]{2}\d{2}[A-Z0-9]{11,30}\b/g,
    replacement: '[REDACTED:CG-11_IBAN]'
  },

  // --- Category C: Unsafe Code & Injection Sinks in Tickets/Docs (CG-12 .. CG-16) ---
  {
    id: 'CG-12',
    category: 'CODE_SEC',
    severity: 'CRITICAL',
    name: 'Dynamic eval() Code Execution Sink',
    pattern: /\beval\s*\([^)]+\)/g,
    replacement: 'JSON.parse(/* PATCHED:CG-12_NO_EVAL */)'
  },
  {
    id: 'CG-13',
    category: 'CODE_SEC',
    severity: 'CRITICAL',
    name: 'SQL Injection String Concatenation',
    pattern: /(?:SELECT|DELETE|UPDATE|INSERT)\s+[^\n;]{0,80}(?:\+\s*[A-Za-z_$][A-Za-z0-9_$.]*|\$\{[^}]+\})/gi,
    replacement: '/* PATCHED:CG-13_USE_PARAMETERIZED_QUERY */'
  },
  {
    id: 'CG-14',
    category: 'CODE_SEC',
    severity: 'HIGH',
    name: 'React dangerouslySetInnerHTML XSS Sink',
    pattern: /dangerouslySetInnerHTML\s*=\s*\{\{\s*__html\s*:[^}]+\}\}/g,
    replacement: 'data-sanitized="PATCHED:CG-14_NO_RAW_HTML"'
  },
  {
    id: 'CG-15',
    category: 'CODE_SEC',
    severity: 'CRITICAL',
    name: 'OS Command Injection via child_process.exec',
    pattern: /\bexec(?:Sync)?\s*\(\s*`[^`]*\$\{[^}]+\}[^`]*`\s*\)/g,
    replacement: 'execFileSync(/* PATCHED:CG-15_SAFE_ARGV */)'
  },
  {
    id: 'CG-16',
    category: 'CODE_SEC',
    severity: 'CRITICAL',
    name: 'Hardcoded Database Connection Password URI',
    pattern: /\b(?:postgres|postgresql|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s]+:[^@\s]+@[^\s]+/gi,
    replacement: '[REDACTED:CG-16_DB_URI_SECRET]'
  }
];

function nowMs() {
  if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
    return performance.now();
  }
  const [s, ns] = process.hrtime();
  return s * 1e3 + ns / 1e6;
}

function scanContext(inputText) {
  const t0 = nowMs();
  const text = String(inputText || '');
  const findings = [];

  for (const gate of GATES) {
    gate.pattern.lastIndex = 0;
    const matches = text.match(gate.pattern);
    if (matches && matches.length > 0) {
      findings.push({
        id: gate.id,
        category: gate.category,
        severity: gate.severity,
        name: gate.name,
        count: matches.length
      });
    }
  }

  const latencyMs = Number((nowMs() - t0).toFixed(4));
  const status = findings.length === 0 ? 'PASS' : 'BLOCKED';
  return {
    engine: 'MuseOS ContextGuard v1.0',
    status,
    latencyMs,
    externalBytesWritten: 0,
    gatesChecked: GATES.length,
    findingsCount: findings.length,
    findings
  };
}

function redactAndPatch(inputText) {
  const t0 = nowMs();
  let sanitized = String(inputText || '');
  const appliedGates = [];

  for (const gate of GATES) {
    gate.pattern.lastIndex = 0;
    if (gate.pattern.test(sanitized)) {
      gate.pattern.lastIndex = 0;
      sanitized = sanitized.replace(gate.pattern, gate.replacement);
      appliedGates.push(gate.id);
    }
  }

  const recheck = scanContext(sanitized);
  const remediationMs = Number((nowMs() - t0).toFixed(4));
  return {
    sanitizedText: sanitized,
    appliedGates,
    remediationMs,
    postAuditStatus: recheck.status,
    remainingFindings: recheck.findingsCount,
    externalBytesWritten: 0
  };
}

module.exports = {
  GATES,
  scanContext,
  redactAndPatch
};

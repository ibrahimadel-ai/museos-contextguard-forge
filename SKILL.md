---
name: museos-contextguard-forge
description: Sub-millisecond (<1ms) deterministic PII, HIPAA, API-key, and code-security firewall for Atlassian Jira & Confluence built on Forge + Rovo + MCP.
---
# Usage
1. Run `node test/verify.js` for 5-second zero-API-key verification (`16/16 PASS`).
2. Deploy natively to Atlassian Cloud via `forge register && forge deploy && forge install`.
3. Invoke via Jira Issue Panel, Rovo Agent (`MuseOS ContextGuard Security Agent`), or MCP (`contextguard_scan` / `contextguard_redact`).

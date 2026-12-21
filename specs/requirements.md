# Spec Room 1 — Requirements (`MuseOS ContextGuard`)

1. **Runs on Atlassian (100% Native Forge):** Zero external LLM calls, zero external database storage (`0B External Disk`), `$0` Forge LLM cost.
2. **Sub-Millisecond Deterministic Scanning:** Scan Jira issues, comments, and Confluence pages across 16 gates (`CG-01`..`CG-16`) in `<1ms` RAM.
3. **1-Click Sanitization:** Deterministically redact API keys, HIPAA/PII identifiers, and patch unsafe code sinks with post-audit re-verification (`PASS`).
4. **Rovo Agent + Atlassian MCP:** Expose `rovo:agent` (`scan-context-action`, `redact-context-action`) and a JSON-RPC 2.0 MCP endpoint (`contextguard_scan`, `contextguard_redact`).
5. **5-Second Zero-API-Key Verification:** Any judge can run `node test/verify.js` with zero `npm install` and zero API keys to verify `16/16 PASS`.

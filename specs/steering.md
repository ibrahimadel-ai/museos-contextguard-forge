# Spec Room 3 — Security Steering & Non-Negotiable Guardrails

- **Zero External Data Egress:** Never transmit Jira/Confluence customer payloads to third-party APIs or disks.
- **Zero Secret Commits:** Never store Atlassian API tokens or `.env` files in Git; `.gitignore` enforces exclusion.
- **Zero Forge LLM Surprise Billing:** Do not invoke paid Forge LLM endpoints; rely strictly on deterministic `<1ms` RAM checks + native Rovo agent modules.
- **Honest Measured Telemetry:** Only report live measured timings from `node test/verify.js` and live Forge runs.

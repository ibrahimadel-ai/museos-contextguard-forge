# Spec Room 2 — System Design & Architecture

- **Layer 1 (Pure JS Deterministic Engine):** `src/engine/contextguard.js` — zero external dependencies, 16 regex/structural gates covering Secrets (6), PII/HIPAA (5), and Code Security (5).
- **Layer 2 (Forge UI Kit 2 Panel):** `src/frontend/index.jsx` — native Jira Issue Panel + Confluence byline item with live latency badge, `0B External` badge, and 1-click `Auto-Redact & Patch`.
- **Layer 3 (Rovo AI Agent):** `src/rovo/agent.js` — connects deterministic RAM telemetry to Atlassian's built-in Rovo assistant (`$0` Forge LLM cost).
- **Layer 4 (MCP JSON-RPC 2.0 Server):** `src/mcp/server.js` — exposes `initialize`, `tools/list`, and `tools/call` for external AI coding agents.

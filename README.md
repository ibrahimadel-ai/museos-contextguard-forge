# MuseOS ContextGuard (`museos-contextguard-forge`)

[![MuseOS ContextGuard CI](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml/badge.svg)](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml)
![Speed](https://img.shields.io/badge/Firewall-%3C1ms%200B--External-047857)
![Platform](https://img.shields.io/badge/Atlassian-Forge%20%2B%20Rovo%20%2B%20MCP-1D4ED8)
![License](https://img.shields.io/badge/License-MIT-0F172A)

**Build with context. Ship with confidence.** Sub-millisecond (`<1ms`) deterministic PII, HIPAA, API-key, and code-security firewall running **100% natively on Atlassian Forge** (`Jira Issue Panel` + `Confluence` + `Rovo Agent` + `Atlassian MCP`) with **0B external storage** and **$0 external LLM cost**.

Built by **[MuseOS Labs](https://museoslabs.xyz)** (`ibrahim@museoslabs.xyz`) for **Atlassian Codegeist 2026** (`Apps for Specialized Industries` / `Software Teams` + `Best Rovo Agent` + `Best App with Atlassian MCP`).

> [!IMPORTANT]
> **Why MuseOS ContextGuard?** Every day, engineers and AI coding agents paste production API keys (`sk-`, `AKIA`, `gsk_`), patient HIPAA MRNs, SSNs, IBANs, and vulnerable code (`eval()`, SQLi, XSS) directly into Jira tickets and Confluence pages. Sending that sensitive enterprise context to external third-party LLM APIs creates a second privacy leak. **MuseOS ContextGuard** inspects and sanitizes all 16 risk classes in `<1ms` strictly inside Atlassian Forge RAM — zero bytes ever leave Atlassian.

> [!TIP]
> **5-Second Verification (Zero API Keys & Zero `npm install` Required):**
> ```bash
> node test/verify.js
> ```
> Runs all **16 adversarial Jira/Confluence test cases** in `eval_corpus.jsonl` + **MCP JSON-RPC 2.0 self-test** using pure Node.js standard library and prints live sub-millisecond latency (`16/16 PASS`).

## 16 Deterministic Security & Compliance Gates (`<1ms` RAM)

| Category | Gate IDs | Threats Blocked & Auto-Redacted |
|---|---|---|
| **Secrets & Cloud Keys** | `CG-01` .. `CG-06` | OpenAI/DeepSeek `sk-`, AWS `AKIA`, Groq `gsk_`, GitHub `ghp_`, Google `AIza`, PEM/RSA Private Keys |
| **Regulated PII & HIPAA** | `CG-07` .. `CG-11` | US SSNs, Payment Card PANs, Clinical Patient MRNs, Direct Personal Emails, Bank IBANs |
| **Unsafe Code Sinks** | `CG-12` .. `CG-16` | `eval()` RCE, SQL Injection concatenation, React `dangerouslySetInnerHTML` XSS, `execSync` Command Injection, Hardcoded DB URIs |

## Deploy to Your Atlassian Cloud Developer Site (`3 Commands`)

```bash
npm install -g @forge/cli
npm install
forge login
forge register && forge deploy && forge install
```

## Spec-Driven Governance & Agent-Native Layout (`22 Files`)

- `src/engine/contextguard.js` — Zero-dependency `<1ms` 16-gate firewall & deterministic `redactAndPatch()` engine.
- `src/frontend/index.jsx` — Native **Forge UI Kit 2** Jira Issue Panel with live latency metrics & 1-click **Auto-Redact & Patch**.
- `src/rovo/agent.js` — Native **Rovo Agent** (`rovo:agent` + `scan-context-action` + `redact-context-action`, `$0` Forge LLM cost).
- `src/mcp/server.js` — **Atlassian MCP** JSON-RPC 2.0 endpoint (`contextguard_scan`, `contextguard_redact`).
- `specs/` + `docs/SOURCE_LINEAGE.md` — 4 Spec-Driven Governance rooms + `eval_corpus.jsonl` + `lessons.md` + `public/llms.txt` + GitHub Actions CI.

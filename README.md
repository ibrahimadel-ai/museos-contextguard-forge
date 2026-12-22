# MuseOS ContextGuard (`museos-contextguard-forge`)

[![MuseOS ContextGuard CI](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml/badge.svg)](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml)
[![Runs on Atlassian](https://img.shields.io/badge/Runs%20on%20Atlassian-0B%20External%20Egress-10b981)](#covered-risk--compliance-gates-16-gates--1ms-ram)
[![Atlassian](https://img.shields.io/badge/Atlassian-Forge%20%2B%20Rovo%20%2B%20MCP-0052cc)](#native-rovo-agent--atlassian-mcp-gateways)
[![Runtime](https://img.shields.io/badge/Node.js-20%2B%20Stdlib%20Only-111827)](#5-second-verification)
[![License: MIT](https://img.shields.io/badge/License-MIT-0f172a)](LICENSE)

**Seatbelts for Jira, Confluence & Rovo Agents.** Catch and erase leaked API keys, patient HIPAA records, and unsafe code inside Jira in **under 0.1 milliseconds** — **100% Runs on Atlassian** (`0B` external disk, `0` external fetch permissions, `$0` external LLM cost).

Built by **[MuseOS Labs](https://museoslabs.xyz)** (`ibrahim@museoslabs.xyz`) for **Atlassian Codegeist 2026** (`Build with context. Ship with confidence.`).

![MuseOS ContextGuard v1.0 Live Split-Screen Demo](docs/contextguard-demo.png)

> [!IMPORTANT]
> **The 3-Second Story (Why ContextGuard Exists)**
> One Friday afternoon, an engineer pastes a production AWS key (`AKIA...`) and a patient chart ID (`MRN-...`) into a Jira ticket while debugging. Within 10 seconds, 50 people can see it — and if an external AI plugin sends that ticket to a third-party LLM API, the company faces a **double privacy breach** (including long-term **"Harvest Now, Decrypt Later"** exposure on external servers).
>
> **MuseOS ContextGuard** stops this inside Atlassian Forge RAM (`<1ms`, **`0B` external egress**, **zero `permissions.external.fetch.backend`** in `manifest.yml`): it flags all **16 risk classes** live inside the Jira Issue Panel, sanitizes them in **1 click** with deterministic post-audit verification (`postAuditStatus === 'PASS'`), and exposes a native **Rovo Agent** + **Atlassian MCP** server.

## Live Demo & 1-Click Forge Install

- **Live Atlassian Cloud Site:** `https://museoslabs.atlassian.net` (Forge UI Kit 2 Issue Panel + Native Rovo Agent)
- **Public Forge Installation Link:** _Activating via `forge deploy && forge install` (Codegeist 2026 submission link)_
- **Video Walkthrough (<5 min):** _Publishing live Jira + Rovo + MCP demo for Codegeist 2026_

> [!TIP]
> **5-Second Verification (Zero API Keys & Zero `npm install` Required):**
> ```bash
> node test/verify.js
> ```
> Runs all **16 adversarial Jira/Confluence test cases** (`eval_corpus.jsonl`) + **live MCP JSON-RPC 2.0 self-test** + **post-redaction self-audit** using pure Node.js standard library (`16/16 PASS`, `~0.08ms` scan, `0B` external egress).

## 1-Line Programmatic Import

```javascript
const { scanContext, redactAndPatch } = require('./src/engine/contextguard');

const report = scanContext('Prod leak: AKIAIOSFODNN7EXAMPLE | MRN-994821');
console.log(report.status, report.latencyMs); // BLOCKED <0.1ms

const fixed = redactAndPatch('Prod leak: AKIAIOSFODNN7EXAMPLE | MRN-994821');
console.log(fixed.postAuditStatus); // PASS (0 remaining risks)
```

## Native Rovo Agent & Atlassian MCP Gateways

| Gateway | Module / Endpoint | Purpose |
| :--- | :--- | :--- |
| **Jira Issue Panel** | `src/frontend/index.jsx` | Live `<1ms` audit card + 1-click `Auto-Redact & Patch` via Forge UI Kit 2 |
| **Native Rovo Agent** | `src/rovo/agent.js` | Conversational `scan-context-action` & `redact-context-action` (`$0` Forge LLM cost) |
| **Atlassian MCP Server** | `src/mcp/server.js` | JSON-RPC 2.0 server exposing `contextguard_scan` & `contextguard_redact` |
| **Agent Manifest** | `public/llms.txt` | Machine-readable discovery catalog for autonomous AI agents |

<details>
<summary><strong>Open Full Engineering Catalog (All 16 Security & HIPAA Gates + Runs on Atlassian Proof + Cumulative Self-Audit + 22-File Architecture)</strong></summary>

### Covered Risk & Compliance Gates (16 Gates · `<1ms` RAM)

| Gate | Severity | Threat Class | Deterministic Enforcement |
| :--- | :--- | :--- | :--- |
| `CG-01` | CRITICAL | OpenAI / DeepSeek / Generic Secret Key (`sk-`) | `[REDACTED:CG-01_API_KEY]` |
| `CG-02` | CRITICAL | AWS Access Key ID (`AKIA...`) | `[REDACTED:CG-02_AWS_KEY]` |
| `CG-03` | CRITICAL | Groq LPU API Key (`gsk_...`) | `[REDACTED:CG-03_GROQ_KEY]` |
| `CG-04` | CRITICAL | GitHub Personal Access Token (`ghp_/gho_`) | `[REDACTED:CG-04_GITHUB_TOKEN]` |
| `CG-05` | CRITICAL | Google Cloud / AI Studio Key (`AIza...`) | `[REDACTED:CG-05_GOOGLE_KEY]` |
| `CG-06` | CRITICAL | Private Cryptographic Key Block (PEM/RSA) | `[REDACTED:CG-06_PRIVATE_KEY_BLOCK]` |
| `CG-07` | HIGH | US Social Security Number (SSN) | `[REDACTED:CG-07_SSN]` |
| `CG-08` | HIGH | Payment Card Number (PAN) | `[REDACTED:CG-08_CARD_PAN]` |
| `CG-09` | HIGH | Clinical Patient Medical Record Number (MRN) | `[REDACTED:CG-09_PATIENT_MRN]` |
| `CG-10` | MEDIUM | Direct Personal Email Exposure | `[REDACTED:CG-10_PERSONAL_EMAIL]` |
| `CG-11` | HIGH | Bank Account IBAN Exposure | `[REDACTED:CG-11_IBAN]` |
| `CG-12` | CRITICAL | Dynamic `eval()` Code Execution Sink | `JSON.parse(/* PATCHED:CG-12_NO_EVAL */)` |
| `CG-13` | CRITICAL | SQL Injection String Concatenation | `/* PATCHED:CG-13_USE_PARAMETERIZED_QUERY */` |
| `CG-14` | HIGH | React `dangerouslySetInnerHTML` XSS Sink | `data-sanitized="PATCHED:CG-14_NO_RAW_HTML"` |
| `CG-15` | CRITICAL | OS Command Injection (`child_process.exec`) | `execFileSync(/* PATCHED:CG-15_SAFE_ARGV */)` |
| `CG-16` | CRITICAL | Hardcoded Database Connection Password URI | `[REDACTED:CG-16_DB_URI_SECRET]` |

### `Runs on Atlassian` Zero-Egress Proof & Cumulative Self-Audit

- **Zero External Egress (`manifest.yml`):** Declares **zero** `permissions.external.fetch.backend` entries — every byte stays inside Atlassian Forge RAM, defeating **"Harvest Now, Decrypt Later"** exposure.
- **Deterministic Post-Audit Gate:** Every 1-click `Auto-Redact & Patch` runs an automatic second-pass verification (`postAuditStatus === 'PASS' && remainingFindings === 0`) before writing back to Jira.
- **Cumulative Regression Harness:** `eval_corpus.jsonl` (16 adversarial payloads) + `lessons.md` + GitHub Actions CI (`contextguard.yml`) enforce zero regressions on every commit.

### Quick MCP `tools/list` Self-Check (Zero Server Needed)

```bash
node -e "const {handleMcpRpc}=require('./src/mcp/server'); console.log(JSON.stringify(handleMcpRpc({jsonrpc:'2.0',id:1,method:'tools/list'}),null,2));"
```

### Spec-Driven Governance & Agent-Native Layout (22 Files)

- `.github/workflows/contextguard.yml` — Automated GitHub Actions CI verifying all 16 gates, MCP JSON-RPC 2.0, and `manifest.yml` integrity.
- `specs/requirements.md`, `specs/design.md`, `specs/steering.md` — Formal specification and zero-egress governance guardrails.
- `docs/SOURCE_LINEAGE.md` — Verified Codegeist 2026 provenance and architectural lineage.
- `hooks/pre-deploy-guard.json` — Automated pre-deploy verification gate.
- `eval_corpus.jsonl` + `lessons.md` — Structured 16-case adversarial evaluation dataset and cumulative engineering log.
- `SKILL.md` + `public/llms.txt` — Agent-importable skill definition and discovery manifest.

</details>

## Deploy to Your Atlassian Cloud Developer Site (3 Commands)

```bash
npm install -g @forge/cli
npm install
forge login
forge register && forge deploy && forge install
```

## Roadmap (`V1 -> V2 -> V3`)

- **V1.0 (Current Release — Codegeist 2026):** 16-gate `<1ms` RAM deterministic firewall (`0B` external egress, `Runs on Atlassian`), Forge UI Kit 2 Jira Issue Panel with 1-click Auto-Redact + post-audit verification, native Rovo Agent, Atlassian MCP JSON-RPC 2.0 server, and green GitHub Actions CI.
- **V2.0 (Atlassian Marketplace & Teamwork Graph Release):** **Atlassian Teamwork Graph — Dependency & Impact Analysis** (mapping leaked secrets and compliance blast radius across linked Jira issues, Confluence pages, and Bitbucket PRs), automatic Confluence page-publish interceptors, custom organization regex policy packs, and immutable HIPAA/SOC 2 compliance audit exports.
- **V3.0 (Enterprise Context Governance Suite):** Cross-workspace **Atlassian Teamwork Graph** policy orchestration across Jira, Confluence, Bitbucket, and Jira Service Management powered by [museoslabs.xyz](https://museoslabs.xyz).

## License & Support

Released under the **MIT License**. If ContextGuard helps protect your Jira & Confluence workflows, please **Star this repository on GitHub!**

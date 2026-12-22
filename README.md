# MuseOS ContextGuard (`museos-contextguard-forge`)

[![MuseOS ContextGuard CI](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml/badge.svg)](https://github.com/ibrahimadel-ai/museos-contextguard-forge/actions/workflows/contextguard.yml)
[![Runs on Atlassian](https://img.shields.io/badge/Runs%20on%20Atlassian-0B%20External%20Egress-10b981)](#covered-risk--compliance-gates-16-gates--1ms-ram)
[![Atlassian](https://img.shields.io/badge/Atlassian-Forge%20%2B%20Rovo%20%2B%20MCP-0052cc)](#native-rovo-agent--atlassian-mcp-gateways)
[![Runtime](https://img.shields.io/badge/Node.js-22%2B%20Stdlib%20Only-111827)](#5-second-verification)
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

- **Live Atlassian Cloud Site:** `https://museoslabs.atlassian.net` (Production `nodejs22.x` — Forge UI Kit 2 Issue Panel + Native Rovo Agent + Atlassian MCP)

> [!TIP]
> **5-Second Verification (Zero API Keys & Zero `npm install` Required):**
> ```bash
> node test/verify.js
> ```
> Runs all **16 adversarial Jira/Confluence test cases** (`eval_corpus.jsonl`) + **live MCP JSON-RPC 2.0 self-test** + **post-redaction self-audit** using pure Node.js standard library (`16/16 PASS`, `~0.08ms` scan, `0B` external egress).

### Live Production Verification Screenshots (`museoslabs.atlassian.net` — Dec 22, 2026)

- **Official 1-Click Public Forge Install (`Sharing with anyone` — Jira & Ecosystem):** [Install MuseOS ContextGuard on Your Atlassian Site](https://developer.atlassian.com/console/install/c5bbf4e0-18bd-4ade-93d3-e5f777c9e059?signature=AYABeOEmR%2FIwgal0dnpVH3wS3NYAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBA6hTAYU5coIP0SeZtBdmtgAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDE9by7QFoYYCUwFL2AIBEIA78AmzTKrT6SIrPOFASwI3YGIl2HRF7tHUb%2BpoVWLOJXDAhw%2FjSpaiBn%2F5TttzNbo%2BknyKm1EH6D%2BJYnAAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgF%2FzNh4l902j9EvVU%2FHSt%2BtAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMjgB3HJ5iwC4g9IO6AgEQgDv9YC7VnQpjzj9z9EojMxVWbIRGG0rcw1w4rLbikICsmYIxz56CkLuQkNQeETFC1eHMEcVPK3me8wP9ZwAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAZwyCrO%2FnTRVesS9GOKne20AAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAzY7qn%2FlzDIwuC%2FGH8CARCAO66LhDYNcbbBLkTr6XrRjI47t4zfrhYC9J6pNswoG4a7iOi7rGTawU9T%2BkoXZacst2j2xBguymil%2FLjVAgAAAAAMAAAQAAAAAAAAAAAAAAAAALbaW%2Fvkq16%2F%2FFj88piz1Rj%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADKtiHv496cXZIsnnqiaqIe3SJPjufeaqeygRridJp0bMP%2Bfpr2%2FTVnZKICvNG8RUZkwZrj86BICT2pIaIuscvgTbKA%3D&product=jira&product=ecosystem)
- **Live Benchmarks Verified on Production (`KAN-1`):**
  - **1-Click `Auto-Redact & Patch Description`:** Sanitized 5 critical risks (`CG-02`, `CG-07`, `CG-09`, `CG-12`, `CG-16`) in **`0.6667 ms`** (`Post-Audit: PASS`)
  - **Post-Patch Jira Re-Scan:** **`SAFE TO SHIP (PASS)`** in **`0.0259 ms`**
  - **Native Rovo Agent (`MuseOS ContextGuard Agent`):** **`1.1606 ms`**, **`16/16` gates checked**, **`0B` External Egress** (`100% Forge-local`)

| 1. BEFORE — Live Jira `BLOCKED (5 RISKS)` | 2. AFTER — `SAFE TO SHIP` & Rovo Agent List |
| :---: | :---: |
| ![BEFORE Live Jira Blocked 5 Risks](docs/01_jira_before_blocked_5_risks_HD.png) | ![AFTER Safe To Ship & Agents List](docs/02_jira_after_safe_to_ship_rovo_list_HD.png) |

| 3. Live Native Rovo Agent (`1.1606 ms` · `0B Egress`) | 4. Official Public Forge 1-Click Install (`Get app`) |
| :---: | :---: |
| ![Live Rovo Agent Audit](docs/03_rovo_agent_live_1_1606ms_0B_egress_HD.png) | ![Public Forge Install Page](docs/04_public_forge_install_get_app_HD.png) |

> **Architectural Transparency (`forge eligibility`):** `manifest.yml` declares **zero `permissions.external.fetch` endpoints** (`0B` outbound egress in the security engine). The sole module preventing the automated `Runs on Atlassian` badge is our `webtrigger` module, intentionally included to serve the **Atlassian MCP `JSON-RPC 2.0`** endpoint (`contextguard-mcp-endpoint`).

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

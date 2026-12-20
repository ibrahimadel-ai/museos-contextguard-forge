# Engineering Lessons Log — MuseOS ContextGuard (Codegeist 2026)

1. **Avoid Forge LLM Billing Trap:** Codegeist 2026 explicitly notes Forge LLMs are optional and not subsidized. Pairing our deterministic `<1ms` pure-JS engine with native `rovo:agent` + `action` delivers AI-assisted security at `$0` external LLM cost.
2. **Classic Unscoped API Token for Forge CLI:** `forge login` requires a classic Atlassian API token (without scopes), not a scoped REST token.
3. **Zero-Dependency Verification (`node test/verify.js`):** Separating pure-JS core logic from Forge runtime imports lets judges and GitHub Actions CI verify all 16 adversarial gates + MCP JSON-RPC 2.0 in `<1s` with zero `npm install` and zero API keys.

# Cicada Guide for ChatGPT

Research U.S. state bills, text, sponsors, recorded votes, and legislator contacts using two packaged skills and a hosted MCP service. Version **0.1.2**, intended publisher **Forrest Satterfield**, distribution **United States**, no payments or purchases.

**Prepared but not submission-ready.** See [readiness](docs/readiness.md) for host verification, recording, and publisher requirements. This repository does not host a server or duplicate its cards.

## Structure

- `plugin.json`: Agent Plugins 1.0 identity, listing, review cases, and publication metadata.
- `mcp.json`: Streamable HTTP connection named `guide-public` with mixed authentication.
- `skills/`: [setup](skills/setup/SKILL.md) for onboarding and connection recovery, and [get-legislation](skills/get-legislation/SKILL.md) for legislative research and its task references.
- `assets/`: creator-supplied PNG artwork and square 512px PNGs for both themes.
- `scripts/`, `tests/`, `schemas/`: validation tools, excluded from the upload.
- `docs/`: submission materials and dated evidence, excluded from the upload.

The endpoint is `https://openai.cicada.guide/mcp`. Tool discovery and the status card work before sign-in. Protected legislative research uses Clerk OAuth. The package declares mixed authentication with CIMD client discovery. If connecting manually, enable OAuth and use the host’s sign-in prompt.

## Research workflows

Try these prompts:

- “Brief me on Alabama HB591 from the 2026 Regular Session.”
- “How did Alabama Representative Rex Reynolds vote most recently?”
- “How can I contact Alabama Representative Rex Reynolds?”

Bill numbers repeat across states and sessions. Provide these details or establish defaults in conversation/project instructions. Explicit requests override defaults; no local settings file is read.

The server supplies bill results, bill workspace, legislator record, and official contact cards. Written answers remain complete without cards. Claims come from returned records, with missing text and coverage limits disclosed. The plugin cannot research Congress, identify representatives by address, rank legislators, predict votes, or contact officials.

## Quick start and commands

Use Node 22+ and npm:

```powershell
npm ci
npm run check
npm test
npm run check:live
node scripts/check-pages.mjs
node scripts/render-icons.mjs
npm run package
```

`check` validates schemas, skills, links, assets, and listing limits. `test` exercises malformed-package rejection. `check:live` checks public access and the OAuth challenge. Set `MCP_OAUTH_ACCESS_TOKEN` in the process environment to also exercise protected research and save evidence. `package` creates and reopens `dist/cicada-guide-<version>.zip`, checks inventory and bytes, and writes a SHA-256 report. `node scripts/check.mjs --submission` also checks for missing required URLs. The portal tracks scans and publisher verification separately.

## Architecture and contributing

The package owns research instructions and portable configuration; the existing OpenAI server owns legislative retrieval and cards. No local executor or settings file is required. See the [architecture overview](docs/architecture.md) and [decision records](docs/README.md#decisions) for the rationale, authentication/schema boundary, and trade-offs.

Read [Contributing](CONTRIBUTING.md) for the change workflow and [AGENTS.md](AGENTS.md) for repository conventions. The [documentation index](docs/README.md) links submission materials, evidence, and the [unreleased changelog](CHANGELOG.md).

## Privacy and provenance

Requests go to the OpenAI MCP endpoint, which can fetch public legislative documents. Optional PostHog instrumentation can collect tool arguments and purpose notes when configured; Cloudflare handles requests and IP-based limits. Read the [connector privacy policy](https://cicada-guide-mcp-openai.cicada-bot.workers.dev/privacy). Keep secrets and unrelated personal information out of requests.

See [support](https://cicadaguide.featurebase.app/help) and [terms](https://cicada.guide/terms-and-conditions). Records may lag official sources. Adapted code and artwork retain their attribution in [LICENSE](LICENSE) and [NOTICE](NOTICE). Neither server is modified by this package.

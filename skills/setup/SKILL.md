---
name: setup
description: Use when a user asks to start using Cicada Guide, connect its MCP server, or check the connection.
---
# Get started with Cicada Guide

## Instructions

Discover the host's Cicada Guide tools and schemas. If a concrete research task and its tools are available, go straight to the [research skill](../get-legislation/SKILL.md) and use only the relevant guidance. For a requested connection check or explicit setup, call `list_states` with the smallest supported read-only request. Its success verifies the connection in this conversation. For an introduction alone, use `show_status` without a lookup.

Cicada Guide provides read-only access to U.S. state legislative records. When no task is given, offer bill lookup by number or topic, a brief with text and votes, or a named legislator's recorded votes or contact details. Ask one concise question about missing information. Reuse supplied scope. Ask for a session only to distinguish bill records. For a suggestion, offer an example prompt. Apply supplied state or session defaults in this conversation, subject to explicit overrides. Keep home addresses private. Apply preferences in this conversation only and avoid writing settings files.

Use `show_status` with kind `information` for introductions or successful checks, `clarification` for questions, and `error` for failures. In ChatGPT, use only Cicada Guide cards. End after the final card succeeds and keep chat text and commentary empty. If cards are unavailable, leave errors to ChatGPT. For explicit troubleshooting in a non-widget client, use short text. Distinguish a successful lookup from a failed card.

## Troubleshooting

If tools are missing or the lookup fails, give the applicable recovery step. The public endpoint is `https://openai.cicada.guide/mcp`, with authentication set to None.

- In ChatGPT, enable or reconnect Cicada Guide and select it in a new chat. If the plugin is unavailable and the host supports custom MCP servers, use the endpoint above.
- In Codex, reuse a working plugin connection or an enabled entry for the endpoint. Check existing entries first. If none matches and setup was requested, run the command if Codex is available, or provide it to the user. If the name belongs to another server, keep that entry and use an unused name. Start a new Codex session.
- In another host, add or enable the endpoint as a Streamable HTTP server and start a session with it enabled.

```sh
codex mcp add guide-public --url https://openai.cicada.guide/mcp
```

Rediscover tools in the new session and retry the failed lookup or resume the requested task. Configuration alone does not verify the connection. If the same failure persists, report the step and wait for a connection change. Verify rendering by observing it in the host.

## Examples

“Help me get started” → show an introduction card and ask for a state and task without a connection probe.

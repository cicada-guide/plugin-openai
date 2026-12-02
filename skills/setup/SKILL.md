---
name: setup
description: Use when getting started with Cicada Guide or connecting, checking, or troubleshooting its MCP server.
---
# Set up Cicada Guide

Discover live schemas and use host-assigned tool names. When a supplied research task can proceed, follow the [research skill](../get-legislation/SKILL.md). Reuse supplied scope in this conversation and honor explicit overrides. Keep preferences in conversation and leave addresses private.

For explicit setup or verification, call `list_states` with the smallest supported request. Success verifies this conversation's connection. For an introduction, go directly to `show_status`. Explain that Cicada Guide reads state legislative records and cannot contact officials. Offer bill lookup, research, votes, or contact details. Ask one question for missing scope. Topics need no bill number and contacts need no session. Offer an example prompt if asked for a suggestion.

Use `show_status` with `information` for introductions and successful checks, `clarification` for setup questions, and `error` for failures. End after the card succeeds. In ChatGPT, show only Cicada cards, leave commentary and final text empty, and leave unavailable-card errors to the host. In clients without cards, give brief text for explicit troubleshooting. Distinguish lookup success from card failure. Verify rendering by observing the card in the host.

For missing tools or a failed lookup, follow [connection recovery](references/recovery.md) for the current host.

# Recover the connection

The MCP server is `https://openai.cicada.guide/mcp` (Streamable HTTP). Tool discovery and `show_status` work before sign-in. Legislative tools require Clerk OAuth.

- **ChatGPT**. Enable or reconnect Cicada Guide and select it in a new chat. Use the host's connection prompt to sign in with Clerk. If the plugin connection is unavailable and the host supports custom MCP servers, add the endpoint with OAuth enabled.
- **Codex**. Use the plugin connection if it exposes the tools. Otherwise look for an MCP entry by endpoint and check that it is enabled. If absent, run the command on an explicit setup request with a usable CLI. Otherwise give the command. If the name belongs to another server, choose an unused name and preserve the existing registration.
- **Other hosts**. Add or enable the server in an OAuth-capable MCP client and complete sign-in through the client.

```sh
codex mcp add guide-public --url https://openai.cicada.guide/mcp
codex mcp login guide-public
```

Start a new session after configuration, rediscover tools, and rerun `list_states` or resume the supplied task. Treat a `401` as a request to sign in or reconnect through the host. If the same failure persists, identify the failing step and wait for a connection change before retrying.

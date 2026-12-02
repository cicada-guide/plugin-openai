# ADR-009: Use mixed Clerk OAuth for the MCP connection

## Status

Accepted, December 1, 2026. Supersedes [ADR-003](003-explicit-anonymous-auth-validation.md).

## Decision

Declare `mixed` authentication and prefer CIMD client registration in `mcp.json`. The MCP endpoint serves public discovery and the status card. The protected-resource document advertises the Clerk issuer, which advertises CIMD and PKCE. Leave endpoint and scope overrides to OAuth discovery.

The project-specific OpenAI extension schema requires the mixed and CIMD declaration and rejects credentials. Validate the transport against the unchanged portable schema separately.

## Alternatives

An anonymous declaration leaves protected research at an OAuth challenge that the declared connection cannot handle. A pre-registered client would tie the portable archive to a specific OAuth client and its approved redirects.

## Verification

Verify the installed candidate with a protected research prompt after Clerk sign-in. A direct protocol check validates the server challenge and discovery, while the installed client must establish the connection and present the tool result.

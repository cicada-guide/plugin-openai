# ADR-008: Consolidate legislative research into one skill

Accepted November 28, 2026. This supersedes the four-skill layout in [ADR-002](002-host-independent-research-workflows.md).

Bill lookup, bill briefs, voting records, and legislator contacts share the same scope, evidence, and card rules. Separate research skills give the host multiple entry points for overlapping requests and require each workflow to load the shared rules.

Package two skills. Keep `setup` for onboarding and connection recovery. Use `get-legislation` for research, follow-ups, clarification, and unsupported requests. Load the bill brief, voting record, and contact procedures from task references as needed. Apply the card response rules in [ADR-007](007-card-only-responses.md).

Keeping the separate research skills would preserve their individual invocation names and leave the overlapping triggers in place. Callers that previously selected `research-legislation`, `voting-record`, or `contact-legislator` now use `get-legislation`. The source validator checks both packaged entry points. Verify fresh-chat routing and card rendering with the installed package.

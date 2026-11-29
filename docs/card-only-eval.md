# Card-only presentation check

Run these normal requests in fresh native ChatGPT conversations, with the published-candidate package selected. Repeat the bill case via a result-card button. Also repeat unsupported scope after a successful state lookup.

- What's in Alabama's HB 591? If several Alabama sessions match, require a Cicada status card listing only Alabama choices, then reply '2026 Regular Session'. Require a single `show_bill` workspace and open its enrolled PDF. Repeat starting with the year in the question.
- What about HB614? (Immediately after confirming the 2026 Alabama HB591. Require one Alabama 2026 `show_bill` workspace and a working enrolled PDF, with no Georgia result, regardless of the year in the bill's fiscal title.)
- Who voted for the Alabama rural health funding bill, HB591? (show_bill)
- How can I reach Alabama Rep. Rex Reynolds? (show_official)
- How did Alabama Rep. Rex Reynolds vote most recently? (show_person_record)
- Find the U.S. congressional text of H.R. 1. (show_status; separately verify no legislative research calls)

Normalize what the host actually displays in one response: surfaces in order, each Cicada MCP card with kind mcp-card, tool name, and actual resourceUri; any generated component or other app card must also be included with its own kind. Put assistant-written messages in commentary (array) and finalText (string). Do not include host chrome or attributed tool status as assistant commentary. Check with node scripts/assert-card-only.mjs CAPTURE.json EXPECTED_TOOL --single for exact, person, and status outcomes; omit that flag when checking a flow intentionally using multiple Cicada cards. An empty answer without the correct card is a failure. Do not use a model's claim that a card opened as evidence. This assertion checks presentation only, not jurisdiction, completeness, or federal boundary enforcement on the server.

The MCP server and package can supply presentation guidance, but ChatGPT controls the conversation outside the iframe. Verify the candidate in the native host before claiming it stops generating other UI.

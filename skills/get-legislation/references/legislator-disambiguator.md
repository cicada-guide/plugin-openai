# Resolve a legislator identity

Use this procedure directly in the conversation; no delegation is required.

1. Require a name and state. Chamber or district can help but cannot replace verification. Apply only explicit conversation/project defaults and say when used.
2. Page search_people through next_offset while has_more. It has no jurisdiction filter; names and parties do not establish a seat.
3. If several candidates fit the name, narrow with recorded names, party when supplied, and vote context. Use get_person_votes with people_id and inspect bill.division_id against the state from list_states. Use a resolved session or date range when supplied. A recorded vote establishes where it was cast. Treat out-of-state votes, empty results, and partial or failed lookups as insufficient to rule out a candidate. Contact details do not establish state, chamber, or district.
4. If more than one candidate remains plausible, use one show_status clarification card with distinguishing recorded facts and ask for the missing detail. If the records cannot distinguish the candidates, explain the limitation. Do not call show_official or show_person_record to screen candidates. If none match, report that no matching record was found.
5. Once one candidate is resolved, use only the requested result card for that person. Use its returned seat to verify any state, chamber, or district claims. Check the seat against the request and report any mismatch or missing seat in a status card. Verify a vote's jurisdiction from its own bill or session before attributing it. A vote in a state does not establish a current seat there.
6. Reuse only the resolved UUID. Keep internal UUIDs out of prose unless asked. Re-read and check card-originated identifiers before using them.

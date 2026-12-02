# Report recorded votes

Use the [identity procedure](legislator-disambiguator.md) and page `get_person_votes` (`people_id`) with requested filters. For latest votes use returned chronology and note same-date ties. Open `show_official` with verified ID and voting_record view when advertised, otherwise `show_person_record`.

Use `get_rollcalls` for bill votes and `get_rollcall_breakdown` for a roll call or party/member split. For a person's vote on a bill, verify both identities and filter `get_votes` by rollcall_id, bill_id or people_id. For votes by subject match scoped bill IDs to vote records. Batch member IDs via `search_people` (1–100).

Report date, scope, description, position, sourced tallies, and incomplete coverage. Verify jurisdiction from the bill or session. Missing rows establish neither absence nor opposition. Use a status card for requested evidence the vote card cannot display.

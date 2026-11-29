# Resolve a legislator

Require name and state or an explicit default. Page `search_people` via `next_offset`; it has no jurisdiction filter. Names, parties, and contact details cannot verify a seat. Narrow plausible matches using recorded names, supplied party, and `get_person_votes` with supplied dates/session where available. Check `bill.division_id` against `list_states`. Out-of-state votes and empty, partial, or failed results cannot rule a match out.

Ask once in `show_status` with distinguishing facts if ambiguity remains. Report no match or insufficient evidence. Reserve the requested result card for the resolved UUID. Check its seat against the request and disclose missing or conflicting data. A vote verifies where it was cast; verify current office from seat data. Keep UUIDs internal unless requested.

# Resolve a legislator and find contacts

Require name and state. `search_people` has no jurisdiction filter. Narrow by recorded name and supplied party. Compare `get_person_votes` (`people_id`, resolved session/date if supplied) to the state's `division_id`. Out-of-state, empty, partial or failed votes cannot exclude a candidate. Votes locate the vote. Seats establish district or chamber. Contact details establish neither.

Use one clarification card for ambiguous matches with recorded distinctions or gaps. Report zero matches. Use only the resolved UUID and requested result card. Report mismatched or missing seats. Omit UUIDs unless requested.

For contacts, call `get_person` and `show_official` with verified `id`; use contact view when advertised. Copy recorded details without inferring ownership or currency. Use `show_status` for requested gaps the card cannot display.

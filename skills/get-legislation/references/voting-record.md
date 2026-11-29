# Recorded votes

Resolve name and state using the identity procedure. Use `get_person_votes` with `people_id` and requested filters. Follow `next_cursor` and disclose dates covered and gaps. Report recorded date, bill/session, motion, position, tally, and sources. Preserve chronology and same-date ties. A missing row establishes neither absence nor opposition.

Use `show_official` with the verified ID and `view: "voting_record"` if advertised, otherwise `show_person_record`. For one roll call, `get_rollcall_breakdown` supplies its card. Put limitations the card cannot show in `show_status`.

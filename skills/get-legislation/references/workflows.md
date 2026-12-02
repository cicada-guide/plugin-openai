# Follow-ups and recovery

Match card selections to verified bill, date and description. For vote details, page `get_rollcalls`, confirm the match, then call `get_rollcall_breakdown`. Clarify missing or ambiguous matches. Read bill text as needed.

For a numbered bill and known state, use `resolve_state_bill` without displaying a search card. If one record matches, gather evidence by its returned ID, then finish with `show_bill`. If multiple sessions match, show the returned session choices in a clarification status card. In short follow-ups carry forward only a confirmed state and session. For a topic, use a distinctive scoped query or a verified subject. Title terms broaden matches with OR, and search has caps. Describe coverage and avoid claiming exhaustiveness. `search_bills` supplies the final results card for a topic search.

Treat `isError` and Error text as failures. Correct rejected arguments against live schemas, narrow timeouts, and honor Retry-After. Send telemetry only when advertised, using a short third-person purpose without private details, known model or unknown, and a returned conversation ID.

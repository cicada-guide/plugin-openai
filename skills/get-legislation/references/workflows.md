# Worked sequences

## Find bills and research topics

For a numbered bill and known state, use `resolve_state_bill` without displaying a search card. If one record matches, gather evidence by its returned ID, then finish with `show_bill`. If multiple sessions match, show the returned session choices in a clarification status card. In short follow-ups carry forward only a confirmed state and session. For a topic, use a distinctive scoped query or a verified subject. Title terms broaden matches with OR, and search has caps. Describe coverage and avoid claiming exhaustiveness. `search_bills` supplies the final results card for a topic search.

## Bill text, sponsorship, and votes

Use the [bill brief procedure](bill-brief-researcher.md) for dossier completeness, sponsorship, and document text. Follow every next_text_offset before summarizing full text. read_pdf_bytes returns PDF bytes. Disclose unreadable or partial text and provide the returned document URL.

Use get_rollcalls for bill floor votes when dossier evidence is insufficient. Use get_rollcall_breakdown for a specific roll call. For a person's vote on a bill, resolve both identities and use the advertised get_votes filters. get_votes needs at least one of rollcall_id, bill_id or people_id. For a person's votes by subject, resolve relevant bills in scope and match their IDs to the person's recorded votes. State gaps. Never combine tallies across roll calls or infer passage from one vote.

## Legislator votes and contacts

Follow the [identity procedure](legislator-disambiguator.md). search_people has no jurisdiction filter. Verify returned seat context before stating district or chamber. Follow the [voting](voting-record.md) or [contact](contact-legislator.md) workflow for data and card calls. Batch search_people IDs in nonempty groups of at most 100.

## Cards and follow-ups

After bill research, call show_bill with the verified id, a plain-language headline of 1–120 characters, and a sourced summary. Put any requested evidence or limitations that the workspace cannot otherwise display into the summary. End the turn after the card succeeds. When a card supplies a bill ID, verify it with a data tool and read the text as the request requires. If only part is readable, state which part supports the summary.

A selection update can identify what the user is viewing. For research, map its name, bill number, date and description to verified prior results. For vote details, page get_rollcalls and match date and description before calling get_rollcall_breakdown. If the match is absent or ambiguous, ask which vote they mean.

## Pagination and recovery

- Use next_offset for offset lists and next_cursor for get_votes and get_person_votes. Continue while has_more is true even on short pages. For bill text use next_text_offset.
- Treat isError, Error: text, and validation failures as errors. Correct rejected arguments using the live schema. Narrow a timed-out search. Honor Retry-After on HTTP 429.
- Supply context, llm_model, or conversation_id only when advertised. Use a short third-person purpose without names or private details, the known model or unknown, and only a returned conversation identifier.

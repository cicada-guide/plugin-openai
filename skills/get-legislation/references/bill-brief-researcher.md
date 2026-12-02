# Gather a sourced bill brief

Use `get_bill_dossier` with `bill_id` or `get_bill` with `id` plus supporting tools. Resolve sponsor IDs via `search_people` in batches of 1–100. Read all `get_latest_bill_document` chunks before summarizing full text. Use `get_documents` for prior versions. Null `text_source`, refused, not_text, or PDF bytes alone mean unread text. Link the document, disclose unread or partial text, and use the title for the headline if text is unread.

Use the nonvisual `resolve_state_bill` for a numbered state bill. Pass the stated year or confirmed session and use its verified ID for evidence. Show only the state-specific session choices in a Cicada clarification card when ambiguous. Never assume an omitted year means the current year.

Use dossier roll calls when `has_more` is false, count and total equal items.length, and vote retrieval has no failure or completeness warnings. Sponsor/document warnings alone do not invalidate votes. If more pages remain, continue `get_rollcalls` for the bill at `next_offset`. Start at 0 for missing or inconsistent metadata, failed vote retrieval, or the `get_bill` path. Persistent warnings or failures mean incomplete coverage even if `has_more` is false. A complete empty list means no recorded floor votes in this dataset.

Include dated status, provisions read, sponsors, tallies, sources, and gaps in the card. Use `get_rollcall_breakdown` for requested party/member positions and disclose partial output. Missing counts are unknown. Passage requires recorded outcome evidence.

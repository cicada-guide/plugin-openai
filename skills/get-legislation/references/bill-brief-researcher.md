# Sourced bill brief

Resolve scope and bill number. Return ambiguous candidates. Use `get_bill_dossier` (`bill_id`) or `get_bill` (`id`) with supporting tools. Batch unresolved sponsor IDs through `search_people` (1–100). Read `get_latest_bill_document` through every `next_text_offset`. Use `get_documents` for older versions. With null `text_source` or `refused`/`not_text`, cite the URL and reason. PDF bytes do not establish text.

Accept dossier votes when `rollcalls.has_more` is false, `count = total = items.length`, and floor-vote warnings indicate neither failure nor incomplete coverage. Report other warnings separately. An empty complete page means no votes recorded here. If more pages exist, use `get_rollcalls` with the same `bill_id` and each `next_offset` while `has_more`. Restart at offset 0 if metadata is missing or inconsistent, retrieval failed, or you used `get_bill`. Preserve warnings and disclose failed or capped scans even after the last page. Use `get_rollcall_breakdown` only for requested party or member positions and disclose partial output.

Call `show_bill` with verified ID, headline (1–120 characters), and sourced summary of identity, dated status, provisions read, sponsors, votes, and gaps. Use the official title for the headline if text is unreadable. Preserve each tally. Missing votes do not establish a 0–0 result or passage.

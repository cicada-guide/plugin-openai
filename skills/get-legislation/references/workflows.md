# Worked sequences

## Find bills and votes

Use distinctive topic terms or a verified subject. Title terms broaden with OR; disclose search caps. For a person's vote on a bill, resolve both identities and use `get_votes` with advertised filters (at least one of `rollcall_id`, `bill_id`, or `people_id`). For votes by subject, match scoped bill IDs to recorded votes. Batch member IDs via `search_people` (1–100). Report gaps and avoid inferring passage from one vote.

## Follow up and recover

Match card selection updates to verified results. For vote details, page `get_rollcalls` and match date and description before requesting a breakdown. Clarify uncertain matches.

Handle `isError`, `Error:` text, and validation failures. Correct arguments using the live schema, narrow timed-out searches, and honor Retry-After on 429.

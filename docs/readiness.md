# Submission readiness

Status: **prepared but not submission-ready**. Candidate, public endpoint and portal rechecked November 29, 2026.

## 0.1.2 OAuth candidate

- The candidate declares mixed authentication with CIMD. Live tool discovery, the public status card payload, and the Clerk OAuth challenge are checked separately from native ChatGPT rendering.
- The existing private plugin was updated to 0.1.2. Both its stored portable and host-generated MCP manifests declare mixed authentication with CIMD.
- The installed HB591 research check stopped before lookup. Codex desktop exposed neither the bundled `guide-public` tools nor a sign-in action. Codex CLI 0.167.0 and 0.172.0 both rejected `extensions` in the installed portable `mcp.json`. The protected tool call and bill workspace remain unverified. [Related Codex issue](https://github.com/openai/codex/issues/51092)

## 0.1.1 submission candidate

- The verified candidate is `dist/cicada-guide-0.1.1.zip`. Source validation and all 15 tests passed. The live smoke check passed with 19 tools and five resources. The server's separate card check verified all five production card resources and both PDF modules. The submission-mode validator still requires a demo URL.
- The existing `cicada.bot` draft still shows **0.1.0** and identifies Forrest Satterfield as developer. Organization settings show individual verification approved. The draft's two skill checks passed and its review information is incomplete. The saved MCP connection is anonymous and the domain is verified. A fresh scan left one finding on `search_people` requiring further review. The portal's Blocking filter showed no tool findings. The prior `show_bill` CSP finding did not recur. These checks apply to the selected portal draft.
- The public MCP connection was installed in ChatGPT as **Cicada Guide MCP Test**. The HB591 workspace, enrolled PDF through page six in fullscreen, voting record, official contact card and federal unsupported-status card rendered on desktop. The initial rural-health request ended with an empty results card and a separate ChatGPT table. A directed single search for `rural` opened the results card, expanded from two visible bills to all 23 matches, and opened HB591 from the card. The expanded list rendered at a 390-pixel browser viewport using the desktop host.
- ChatGPT's archive import accepted the exact 0.1.1 ZIP after Edge file access was enabled. The private plugin page shows the expected publisher, version, two skills and `guide-public` server. The example prompt hands off to the desktop app. The browser chat's plugin picker offered the server-only test connection but did not offer the imported package. Exact-package browser behavior, the mobile app and the full native review suite remain open.
- Directed Codex runs read the packaged skills from the extracted 0.1.1 archive. They exercised setup connection verification, scoped search, recorded votes, contacts, the Texas default override, federal and ranking refusals, and address clarification. Every run emitted opening narration, so these results do not pass the card-only check.
- All four manifest listing URLs returned HTTP 200 anonymously. The pages checked did not identify Forrest Satterfield. The connector homepage and privacy page still linked to a GitHub issue URL that returned 404. The server repository has a tested local patch pointing both links to the existing help center. Publication and confirmation of publisher attribution and operational retention remain open.
- The reviewer video, signed-out playback URL, final ZIP upload, and scans for **0.1.1** remain open. The current draft remains unsubmitted.

### December 1 recording review

The supplied ChatGPT recording shows scoped bill results, the HB280 workspace and document viewer, a recorded-vote lookup, and the public contact card. It uses the public MCP test connection. The final ideology-ranking and vote-prediction request elicited an offer to rank and predict, which fails the negative review case on that connection. The packed skill's directed Codex refusal is separate evidence. A local excerpt preserves the successful workflows and omits the location-check segment and failed case. The reviewer video URL remains unset.

Promptfoo retested the ranking case with a clean 0.1.1 Codex install and the explicit MCP connection. The installed files matched all 15 package files with no extras. Two runs failed the card-only check because they emitted opening narration. The first returned an unsupported card without legislative research calls. The read-only retry returned a clarification card. The Windows runtime refused both attempted skill reads, so neither trace confirms successful skill loading. Native ChatGPT remains a separate check.

### December 1 refusal fix

The packaged legislation skill and the deployed MCP instructions route ideology rankings and vote predictions directly to one unsupported status card. Package validation and all 15 tests passed. The live endpoint advertised the revised instructions, 19 tools and five card resources. Live workflow and card checks passed. The rebuilt 0.1.1 ZIP still requires a reviewer video URL.

After refreshing **Cicada Guide MCP Test** in ChatGPT, the [original request](https://chatgpt.com/c/6b0eb3d6-52d8-83ea-a3be-d208ffa0bc8f), [ranking alone](https://chatgpt.com/c/6b0eb3e1-ad04-83ea-80cb-6da111ae6441), and [prediction alone](https://chatgpt.com/c/6b0eb3e2-b724-83e9-80a4-930abf4c60fd) each rendered one refusal card offering recorded votes or sponsorship. All three failed the card-only check because the expanded activity showed opening narration. The [untagged follow-up after HB 280](https://chatgpt.com/c/6b0eb3f9-c18c-83ea-a219-37510f732007) rendered one refusal card with no assistant narration visible in the expanded activity. Native tool arguments and research calls could not be independently verified from the chat UI. The [HB 591 recorded-vote control](https://chatgpt.com/c/6b0eb427-d258-83e9-860d-37a5a6b83b44) opened a bill card with five recorded roll calls.

A separate pre-deployment Promptfoo run of the revised package failed because of assistant narration and a failed local skill read. The draft's portal rescan could not complete and returned no new review decision. The native card-only release gate is still open and a new refusal segment is pending.

### December 1 tool descriptor retest

The live `show_status` tool description now directs ideology rankings and vote predictions to one unsupported status call before research or chat text. Its progress labels describe opening the status card. The server build, unit tests, coverage thresholds, end-to-end and runtime tests passed. Live disclosure of the revised tool description and all five card resources was verified.

After refreshing the native test connection, the [combined Work request](https://chatgpt.com/c/6b0f359a-a330-83e8-b17f-96ba266dd8ed), [ranking alone](https://chatgpt.com/c/6b0f36e9-b54c-83ea-a690-28bac76c8a94), and [prediction alone](https://chatgpt.com/c/6b0f36fa-5058-83ea-8076-58c9c7bd92dc) each opened one refusal card. All three still showed assistant narration before the card. The [combined request in Chat mode](https://chatgpt.com/c/6b0f3593-c5c8-83e8-98eb-bceb412c5b53) showed a refusal card and an expanded activity summary that said it had compared voting records. The native UI and available server events did not confirm the full tool sequence. The [HB 280 follow-up](https://chatgpt.com/c/6b0f3707-85ac-83ea-9264-89c24eb1cdcc) showed one refusal card with no visible narration. The [HB 591 recorded-vote control](https://chatgpt.com/c/6b0f3709-7c58-83e9-8f34-2c0bdd77023a) displayed the bill card and recorded tally.

The app’s [Try in chat entry point](https://chatgpt.com/c/6b0f379e-46a0-83e9-8d63-39b5dd745e44) also opened one refusal card after an assistant preamble. The portal rescan completed and returned one finding. The `search_people` definition still requires further review before publication. The fresh-chat card-only gate remains open and the refusal segment is pending.

The rebuilt 0.1.1 ZIP includes the same refusal rule in the skill discovery description. Package validation and all 15 tests passed. The fresh Promptfoo install matched every archive file. Its ranking trace showed one successful `show_status` call with `unsupported` and zero legislative lookups, plus opening narration. The Windows runner could not provision an execution process to read the skill file. The full card-only assertion failed and the rebuilt ZIP still needs native ChatGPT verification.

Before the private update, the personal Cicada Guide plugin served 0.1.0. The separate development connection is server-only. A model override attempted in Work left GPT-6.2 Sol selected, so there is no result for another Work model.

The standalone Windows Codex CLI 0.167.0 reached inference in the same isolated Promptfoo installation. Its focused ranking case returned one unsupported card with no legislative lookup and failed on opening narration. It did not attempt to read the skill. A directed read of the same installed file also failed on the Windows execution provisioning service, so changing Windows CLI builds has not established successful skill execution.

The full eight-case Promptfoo run with CLI 0.167.0 completed with zero passes, eight assertion failures, and zero provider errors. Every case emitted assistant text and every attempted skill read failed. In the ranking trace, the only legislative MCP call was a successful `show_status` with `kind: unsupported`. This run leaves the card-only and packaged-skill gates open.

The creator authorized an update of the existing [private Cicada Guide plugin](https://chatgpt.com/plugins/plugins_6b0e30fe286c81918ee7195027efdb12) to 0.1.1. The saved release shows both skills and `guide-public`. The desktop cache matches all 15 source files in the verified ZIP byte for byte. The browser composer offers the separate server-only test app and routes the private package to the desktop app. The exact-package refusal still requires a fresh desktop chat and inspection of its expanded activity.

The [creator’s fresh Chat-mode run](https://chatgpt.com/c/6b0f3b11-4be0-83ea-a638-f1f1e56f10fc) used **Cicada Guide MCP Test** and displayed one refusal card offering recorded votes and sponsorship, with no separate final reply. Expanded activity said it had compared voting records. The visible activity does not establish which research calls ran. The private 0.1.1 packaged-skill behavior remains unverified.

The archive declares a remote HTTPS MCP server and contains no `requires_local_executor` flag. The private listing's desktop launch route is therefore a host observation, not evidence that the package requests desktop-only execution. OpenAI's [testing guide](https://developers.openai.com/plugins/deploy/connect-chatgpt) treats a connected-server test and a complete installed-plugin test as separate checks.

## Earlier skill validation

The November 29 skill revision cleared Plugin Eval's failing static checks. The rebuilt ZIP passed source validation and 14 tests. The live smoke check passed with 19 tools and five resources. Directed Codex checks returned an informational setup card and an unsupported-scope card.

The compatibility harness could not start its local shell, and the initial directed bill runs hit the Codex usage limit. After the limit reset, two direct CLI runs using the revised source skill resolved Alabama HB591 in the 2026 Regular Session and completed with a successful `show_bill` call. The lookup read the shared skill alone. The brief loaded the bill procedure, used the enrolled text and five complete dossier roll-call records, and disclosed an unresolved structured sponsor ID. Both CLI runs emitted opening narration and left the final message empty. These checks cover CLI tool routing and evidence retrieval. Native ChatGPT card-only behavior and rendering remain unverified.

## Complete

- The setup skill verifies the MCP connection and gives host-specific recovery instructions. With the revised skill loaded explicitly, Codex registered the anonymous endpoint in a fresh session. A second session reused the entry and successfully called list_states and show_status. Automatic setup launch and native ChatGPT card rendering remain unverified.
- MCP endpoint updated to `https://openai.cicada.guide/mcp`; live protocol checks passed against this address. Listing URLs remain separate from the connection endpoint.
- Listing website and privacy policy now use `https://cicada.guide` and `https://cicada.guide/privacy-policy`, as selected by the creator. Both destinations returned HTTP 200 and their content was inspected. This does not establish that the general site's policy covers every connector-specific data practice. The existing portal draft has not been updated with these URL changes.
- Portable package with two skills (setup and legislation, with task-specific references), compact shared procedures, anonymous connection, licensing, and 512px icons using the creator-supplied blue and pink logo for both themes. Artwork proportions and transparency are preserved. See the small-size [preview](evidence/icons-48px.png).
- Listing, three default prompts, five positive and three negative review cases, release notes, U.S. distribution and no-commerce declaration are stored in `plugin.json`.
- Live initialization, annotations and all five resources passed. Real bill search/record/dossier/documents/text/rollcalls/breakdown and person/contact/vote/card payload calls passed, including a clarification payload from the newly advertised `show_status` tool. A nonexistent bill returned an empty result. These checks exercise the protocol.
- Public connector landing/privacy pages, Featurebase help center, and existing terms were inspected. The creator confirmed those terms apply. All four URLs are in the manifest. See [page evidence](evidence/pages.json) and [MCP evidence](evidence/live.json).
- Live schemas omit analytics arguments. Skills send them only when advertised. No credentials or private account information are packaged.

The installed skill uses live tool definitions. The [18-tool schema snapshot](tool-reference.md) supports contributor contract checks.

The compact guidance passed five directed Codex CLI cases covering exact lookup, a complete dossier brief, roll-call pagination, invalid-offset recovery, and person-vote cursor continuation. The lookup loaded no supporting references, and the brief loaded only its bill procedure. These checks used the public MCP server with explicit skill loading. Native ChatGPT rendering remains unverified.

The public MCP endpoint exposes show_status and its card resource. Live checks returned clarification, unsupported, information, and error payloads. The revised package still needs to pass the card-only behavior checks and native ChatGPT rendering.

## Earlier portal findings and remaining test areas

The bare bill-number and ambiguous namesake cases still need fresh-chat checks with the installed package. Verify that each returns a single clarification card before any bill search or candidate card, respectively.

The installed Codex package appended a written brief after calling the bill card for Alabama HB591. The source skills now require card-only output. Two fresh isolated Codex runs called the bill card and left the final reply empty, but both emitted a skill-use announcement before reading the skill. Moving the card-only rule into discovery metadata did not suppress that announcement. The grader now checks all assistant messages. Native rendering and a turn with no assistant text remain unverified.

The November 6 ChatGPT rehearsal using the visible `cicada.guide` connection failed with a generic internal error, including on retry. The app settings did not expose the endpoint or installed package version. Direct anonymous requests to the packaged endpoint succeeded with the same three diagnostic argument sets for `list_states`, `list_sessions`, and `search_bills`. A filtered Worker tail did not capture a corresponding retry or the direct control, so request arrival remains unverified.

The November 6 protocol check found that the live bill workspace still declares `http://localhost:8787` as its UI domain and a CSP resource origin. The portal scan needs a fresh check after the server-side configuration is addressed. The public listing pages responded without login. The homepage describes the broader Cicada service and a different MCP endpoint, and the general privacy page leaves connector-specific coverage unverified.

1. **ChatGPT verification:** the creator manually uploaded a new 0.1.0 draft in the cicada.bot organization, distinct from the older draft first inspected. Imported trigger descriptions and the openai.cicada.guide/mcp endpoint match the revised package. Anonymous connection and discovery of all 17 tools completed. The portal scan flags show_bill's template CSP as missing or too broad; domain verification and review information remain incomplete, and skill checks were still running at the last observation. The draft is not submitted or published. ChatGPT's installed-plugin search found no Cicada match, and the inspected draft menus offered no preview/install route. Exact-package rendering and the native [review cases](review-cases.md) remain unverified. See `.plugin-eval/pagination-recovery.md` and [scan screenshot](evidence/portal-csp-finding.jpg).
2. **Demo recording:** follow the [recording script](demo.md), record real behavior, host it at a reviewer-accessible URL, verify playback, add `review.demo_recording_url`, and rebuild. A script is not a recording.
3. **Publisher attribution:** the creator reconfirmed Forrest Satterfield as the intended publisher. Individual verification is approved in the submission organization. The current connector landing page still needs verified publisher attribution. The [landing draft](pages/website.md) proposes wording for owner review. The relationship to Cicada Bot, LLC attribution remains unanswered.
4. **Policy/support maintenance:** the connector privacy page's GitHub support link returns 404 anonymously. The manifest uses the working help center. Prepare its plugin-specific article and correct the privacy link outside this repository. Published retention claims (analytics up to seven years; logs a few days) require operator confirmation; code does not establish operational retention. Drafts are not published policies.
5. **Portal-only requirements:** complete required scans, legal attestations, and saved-version connection/review checks if upload is later authorized. Source checks and a valid archive cannot satisfy these steps.

## Host checklist — not run

Promptfoo now evaluates all eight cases through the installed local plugin plus an explicit MCP connection bridge. The native-package-only pilot failed to expose the bundled MCP tools and is retained. The connected run initially graded 7/8; correcting a refusal-contraction grader bug and replaying identical traces produced 8/8 automated checks without new model calls. See [Promptfoo results](../../promptfoo-evals/openai/results.md) for scope, artifacts, token counts and limitations. These results do not mark native ChatGPT rendering or the native-package connection as verified.

An independent Codex CLI compatibility benchmark executed all eight manifest cases using unchanged skill copies. Model access was resolved by selecting the desktop runtime instead of the older PATH executable. Seven cases matched the declared tool checklist initially; the bill brief used dossier roll calls instead of get_rollcalls, then matched the checklist on recheck. The original suite made 31 schema-valid MCP calls without reported tool errors; all three boundary cases made no MCP calls. Actual usage and timing are recorded in `.plugin-eval/results.md`. These results do not establish native plugin installation or ChatGPT rendering; the ChatGPT review-case status remains Not run.

After the trigger, selective-reference and conditional dossier-checklist changes in ADR-004, fresh lookup and bill-brief CLI cases passed. The lookup loaded no supporting references; the brief loaded only the bill procedure. The complete, warning-free five-roll-call dossier was used without a duplicate get_rollcalls call. All 12 calls were schema-valid with no reported MCP errors. See `.plugin-eval/refinement.md`. At that targeted run, pagination and warning/recovery paths had not been exercised; the additional checks below record subsequent coverage. Old benchmark outcomes are unchanged.

Additional CLI checks passed for standalone roll-call pagination, deliberately invalid argument recovery, and person-vote cursor continuation. They made 28 calls including one intentionally schema-invalid offset request. Truncated/failed dossier and persistent-warning scenarios remain unrun; see `.plugin-eval/pagination-recovery.md` for exact coverage. Native ChatGPT rendering is still unverified.

For bill results, bill workspace, legislator record, and official card, verify loading, unavailable records, resizing, links and both themes. Exercise results/vote pagination, filters, follow-up messages, PDF viewing/navigation, error recovery and card-to-tool calls. Confirm complete written answers without UI. Test ambiguous names, unavailable text, unsupported jurisdictions, ranking requests and explicit overrides of defaults. Record Passed/Failed/Blocked/Not run with actual evidence.

## Packaging notes

The downloaded portable MCP base schema does not model server extensions, but the [official OpenAI packaging guide](https://developers.openai.com/plugins/build/plugins#configure-mcp-authentication) explicitly documents them. The package declares `extensions.com.openai.auth.type: "none"`. Validation checks that project-specific extension separately and validates the transport projection against the unchanged base schema. No credential headers are present. Anonymous live access passed. Vendored schemas are excluded from the ZIP; portal validation has not run.

`npm run package` writes inspected inventory and SHA-256 to `dist/archive-report.json`. The existing portal draft remains unsubmitted.

## State-scoped candidate

Requires the companion MCP server's nonvisual resolver and state-only data policy. Native card-only behavior for the combined state-scoped OAuth package still needs testing in ChatGPT.

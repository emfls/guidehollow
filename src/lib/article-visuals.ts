export interface ArticleVisual {
  src: string;
  alt: string;
  caption: string;
}

export const articleVisuals: Record<string, ArticleVisual> = {
  'a-practical-ai-prompt-framework': {
    src: '/visuals/prompt-framework-five-part-loop.svg',
    alt: "Five-part prompt diagram separating Goal, Inputs, Boundaries, Format, and Human verification.",
    caption: "Keeping verified inputs separate from boundary constraints prevents silent assumptions. Original process diagram.",
  },
  'ai-clarifying-question-gate-missing-information': {
    src: '/visuals/clarifying-question-gate-flow.svg',
    alt: "Four-step prompt rule deciding when an AI should ask one high-impact question versus drafting with explicit placeholders.",
    caption: "Block silent guessing on critical constraints while letting minor gaps stay marked [TBD]. Original editorial diagram.",
  },
  'ai-data-privacy-checklist-for-small-businesses-and-teams': {
    src: '/visuals/team-ai-data-privacy-redaction-tiers.svg',
    alt: "Three-tier AI data privacy classification separating public data, redacted drafts, restricted secrets, and account controls.",
    caption: "Classify workplace data into Green, Amber, and Red tiers before pasting notes into any AI chat. Original editorial diagram.",
  },
  'ai-pdf-summary-missing-tables-ocr-check': {
    src: '/visuals/pdf-ocr-text-layer-check.svg',
    alt: "Four-step PDF audit verifying selectable text, catching image-only pages, running OCR cleanly, and reconciling table totals.",
    caption: "Image-only pages and complex tables often vanish silently unless you test text extraction first. Original editorial diagram.",
  },
  'ai-privacy-basics': {
    src: '/visuals/ai-privacy-basics-redaction-workflow.svg',
    alt: "Four-step everyday privacy redaction workflow before sending a prompt to an AI assistant.",
    caption: "Strip personal identifiers locally, check account settings, and restore real names only after drafting. Original privacy diagram.",
  },
  'ai-project-brief-requirements-traceability-matrix': {
    src: '/visuals/requirements-traceability-matrix-flow.svg',
    alt: "Workflow linking approved brief lines to traceable requirement IDs, flagging scope creep, and verifying coverage.",
    caption: "Bind every deliverable row to an explicit approved source ID and isolate unconfirmed suggestions. Original editorial diagram.",
  },
  'ai-text-cleanup-unicode-normalization': {
    src: '/visuals/unicode-normalization-text-audit.svg',
    alt: "Four-step cleanup exposing invisible zero-width spaces, smart quotes, NFC/NFD accents, and non-breaking spaces.",
    caption: "Smart quotes, non-breaking spaces, and decomposed accents quietly break lookups and CSV joins. Original editorial diagram.",
  },
  'ai-valid-json-without-inventing-data': {
    src: '/visuals/valid-json-no-invented-data.svg',
    alt: "Workflow pairing strict schema keys, explicit null rules for missing values, syntax validation, and source comparison.",
    caption: "Valid JSON syntax does not mean accurate data\u2014require explicit null for every absent field. Original editorial diagram.",
  },
  'api-key-pasted-into-chatgpt-incident-response': {
    src: '/visuals/api-key-exposure-containment-steps.svg',
    alt: "Four-step API key leak containment order starting with immediate issuer revocation before rotation, log audit, and chat cleanup.",
    caption: "Revoke and rotate exposed credentials at the provider console immediately; deleting the chat comes last. Original security diagram.",
  },
  'audit-ai-csv-duplicate-removal-without-losing-rows': {
    src: '/visuals/csv-deduplication-audit-flow.svg',
    alt: "Four-stage CSV check separating exact duplicates from conflicting same-ID rows and reconciling row counts and totals.",
    caption: "Exact duplicate rows can be dropped; conflicting rows with the same ID need human review. Original editorial diagram.",
  },
  'audit-ai-monthly-totals-with-timestamps': {
    src: '/visuals/monthly-timestamp-cutoff-audit.svg',
    alt: "Visual comparison between buggy <= end-of-month string/date cutoffs that drop late-night orders and safe half-open intervals.",
    caption: "Use half-open intervals (&gt;= Nov 1 00:00 and &lt; Dec 1 00:00) so 23:59 orders are never skipped. Original editorial diagram.",
  },
  'audit-ai-number-rounding-and-unit-conversions': {
    src: '/visuals/rounding-unit-conversion-audit.svg',
    alt: "Four-step numerical audit covering unit consistency, exact intermediate precision, bankers vs half-up rounding, and total reconciliation.",
    caption: "Keep full precision during intermediate steps and verify metric, imperial, and currency labels. Original editorial diagram.",
  },
  'audit-ai-sql-query-group-by-having-aggregations': {
    src: '/visuals/sql-group-by-having-null-audit.svg',
    alt: "Four-step SQL review checking pre-aggregation WHERE filters, NULL exclusion in COUNT/AVG, join row fan-out, and date truncation.",
    caption: "A query that runs without syntax errors can still double-count revenue or drop NULL rows silently. Original editorial diagram.",
  },
  'audit-ai-url-query-parameters-utm-encoding': {
    src: '/visuals/url-utm-query-parameter-audit.svg',
    alt: "Four-part URL hygiene guide checking single question mark placement, percent-encoding, fragment order, and lowercase UTM consistency.",
    caption: "Duplicate ? marks, unencoded spaces, or misplaced #fragments silently break analytics attribution. Original editorial diagram.",
  },
  'build-policy-faq-with-ai-without-inventing-rules': {
    src: '/visuals/policy-to-faq-citation-workflow.svg',
    alt: "Four-step workflow binding every FAQ answer to exact policy clauses, keeping caps and exceptions, and flagging unanswered questions.",
    caption: "Preserve conditions, caps, and notice periods verbatim\u2014and never fill policy silence with guesses. Original editorial diagram.",
  },
  'business-writing-ai-prompts-reports-proposals-meeting-notes': {
    src: '/visuals/workplace-ai-prompt-template-architecture.svg',
    alt: "Four-block workplace prompt template architecture separating context, verified facts, guardrails, and output shape.",
    caption: "Separating verified notes from formatting constraints keeps workplace drafts clear and accurate. Original prompt diagram.",
  },
  'chatgpt-file-upload-problems': {
    src: '/visuals/chatgpt-file-upload-triage.svg',
    alt: "Four-step troubleshooting flow isolating file size and format limits, password protection, scanned PDFs, and browser/network blockers.",
    caption: "Isolate format limits, encrypted files, browser extensions, and raster PDFs using a clean test file. Original editorial diagram.",
  },
  'chatgpt-projects-recurring-work-setup': {
    src: '/visuals/chatgpt-projects-memory-boundaries.svg',
    alt: "Four-step ChatGPT Projects layout separating approved reference files, concise instructions, thread scope, and privacy audits.",
    caption: "Separate frozen reference documents from rough drafts to prevent stale assumptions in recurring workspaces. Original workflow diagram.",
  },
  'chatgpt-search-vs-deep-research-vs-standard-chat': {
    src: '/visuals/chatgpt-modes-decision-guide.svg',
    alt: "Comparison matrix separating drafting from known notes, fast current lookups, and multi-source evidence synthesis.",
    caption: "Match the ChatGPT mode to your evidence requirement instead of searching when you only need editing. Original editorial diagram.",
  },
  'chatgpt-shared-links-audit-revoke-access': {
    src: '/visuals/chatgpt-shared-links-audit-steps.svg',
    alt: "Four-step privacy audit verifying canonical share URLs, locating active links in Settings, revoking access, and accounting for saved copies.",
    caption: "Revoking a share link stops new visits, but never deletes copies recipients already saved. Original editorial diagram.",
  },
  'chatgpt-vs-claude-vs-gemini-practical-workflow-comparison': {
    src: '/visuals/chatgpt-claude-gemini-workflow-matrix.svg',
    alt: "Four-column workflow decision guide comparing ChatGPT, Claude, Gemini, and mandatory human verification.",
    caption: "Choose an AI assistant by where your files live and what review step your task demands. Original workflow diagram.",
  },
  'check-ai-calendar-invite-recurrence-rules': {
    src: '/visuals/calendar-rrule-timezone-audit.svg',
    alt: "Four-stage verification covering TZID vs UTC timestamps, DST shifts, EXDATE exclusions, and calendar client preview.",
    caption: "Wrong UTC Z suffixes, missing TZID headers, or broken COUNT/UNTIL rules silently shift meetings. Original editorial diagram.",
  },
  'check-ai-chart-alt-text': {
    src: '/visuals/chart-alt-text-accessibility-audit.svg',
    alt: "Four-point WCAG alt-text review checking chart type, exact axis units, real trend direction, and verified high/low numbers.",
    caption: "Visual summaries frequently invert trends or smooth over drops\u2014verify values directly from the CSV. Original editorial diagram.",
  },
  'check-ai-flashcards-before-anki-import': {
    src: '/visuals/anki-flashcard-csv-audit.svg',
    alt: "Four-step Anki QA catching unescaped delimiters, bloated multi-fact cards, factual drift from lecture notes, and UTF-8 formatting.",
    caption: "Fix delimiter breaks, split multi-fact cards, and verify every definition against source notes. Original editorial diagram.",
  },
  'check-ai-meeting-times-time-zones': {
    src: '/visuals/meeting-timezones-dst-audit.svg',
    alt: "Four-step timezone check distinguishing IANA city zones from ambiguous EST/EDT abbreviations across spring and fall DST dates.",
    caption: "US, UK, EU, and Australia switch clocks on different weeks\u2014always verify with exact IANA cities. Original editorial diagram.",
  },
  'compare-two-documents-ai-without-missing-changes': {
    src: '/visuals/document-diff-audit-workflow.svg',
    alt: "Four-stage document comparison pairing deterministic line diffs with structured AI impact summaries and clause-level verification.",
    caption: "Run a real text diff first so minor wording, date, or fee changes never slip past an AI summary. Original editorial diagram.",
  },
  'extract-meeting-action-items-with-ai': {
    src: '/visuals/meeting-notes-approval-boundary.svg',
    alt: "Approved meeting notes move through three verification questions to a factual action summary, while unapproved suggestions remain excluded.",
    caption: "A practical boundary: only approved decisions and explicitly assigned tasks enter the action summary. Illustrative process diagram.",
  },
  'few-shot-prompt-examples-teach-rules-not-keywords': {
    src: '/visuals/few-shot-rules-vs-keywords.svg',
    alt: "Four-step few-shot engineering guide balancing edge cases, contrasting near-misses, and testing unseen examples.",
    caption: "Include contrasting edge cases so the model learns your real boundary instead of memorizing words. Original editorial diagram.",
  },
  'few-shot-schema-validation-pydantic-json': {
    src: '/visuals/pydantic-json-schema-validation.svg',
    alt: "Four-step developer loop defining strict Pydantic v2 models, pairing few-shot examples, validating locally, and retrying cleanly.",
    caption: "Pair concise schema rules with deterministic validation and sanitized error-only retry loops. Original editorial diagram.",
  },
  'fix-broken-ai-json-output-trailing-commas-markdown-fences': {
    src: '/visuals/ai-json-repair-pipeline-diagram.svg',
    alt: "Workflow stripping Markdown fences, normalizing smart quotes and Python literals, removing trailing commas, and checking schema.",
    caption: "Strip prose wrappers, Markdown fences, comments, and trailing commas, then inspect field types. Original editorial diagram.",
  },
  'getting-started-with-chatgpt': {
    src: '/visuals/getting-started-two-turn-verification.svg',
    alt: "Two-turn workflow showing first draft generation, targeted defect correction, and final diff inspection.",
    caption: "Treating Turn 1 as a rough draft for Turn 2 inspection avoids accepting subtle mistakes. Original editorial diagram.",
  },
  'how-ai-tokens-work-and-how-to-estimate-api-costs': {
    src: '/visuals/ai-tokens-cost-breakdown-diagram.svg',
    alt: "Diagram breaking down tokenization, output-to-input price multipliers, multi-turn resend growth, and model routing.",
    caption: "Estimate tokens before launching workflows and route routine tasks to fast budget tiers. Original editorial diagram.",
  },
  'how-to-anonymize-sensitive-data-before-using-chatgpt-or-claude': {
    src: '/visuals/local-pii-anonymization-roundtrip.svg',
    alt: "Four-step workflow showing local PII masking, safe AI prompt submission, draft verification, and local restoration.",
    caption: "Never paste raw customer emails, API secrets, or client identities into external web chats. Original editorial diagram.",
  },
  'how-to-build-reusable-prompt-templates': {
    src: '/visuals/reusable-prompt-template-slots.svg',
    alt: "Four-step template structure isolating static rules from bracketed {{INPUT}} slots so old client data never carries over.",
    caption: "Separate frozen instructions from clear {{PLACEHOLDER}} variables and reset context each run. Original editorial diagram.",
  },
  'how-to-draft-emails-with-ai': {
    src: '/visuals/email-drafting-boundary-check.svg',
    alt: "Four-step workplace email drafting check keeping approved dates, facts, and open questions intact.",
    caption: "Supply exact verified facts and diff dates and promises before sending any AI-assisted email. Original workflow diagram.",
  },
  'how-to-handle-ai-context-limits': {
    src: '/visuals/context-limit-handoff-packet.svg',
    alt: "Transition from an overloaded conversation to a fresh chat via a human-checked handoff summary.",
    caption: "Compact human-checked handoffs preserve core rules when starting a clean session. Original workflow diagram.",
  },
  'how-to-summarize-long-documents-with-ai': {
    src: '/visuals/document-summary-omission-audit.svg',
    alt: "Four-stage document summary audit comparing source sections, numbers, exceptions, and final output.",
    caption: "Audit long-document summaries section by section to catch dropped exceptions, dates, and caps. Original editorial diagram.",
  },
  'how-to-use-ai-for-spreadsheet-tasks': {
    src: '/visuals/spreadsheet-formula-verification-loop.svg',
    alt: "Four-step spreadsheet formula audit covering cell ranges, blank and text traps, manual checks, and rollout.",
    caption: "Test AI-suggested formulas on edge-case sample rows before applying them across a full workbook. Original verification diagram.",
  },
  'how-to-use-chatgpt-search': {
    src: '/visuals/chatgpt-search-source-verification.svg',
    alt: "Three-step search audit: remove private identifiers, open cited primary URLs, and log missing exceptions.",
    caption: "Inspect the underlying primary page rather than relying solely on summary text. Original verification diagram.",
  },
  'how-to-verify-ai-generated-information': {
    src: '/visuals/verify-ai-information-ledger.svg',
    alt: "Four-step verification method splitting answers into atomic claims and labeling each Supported, Contradicted, or Unresolved.",
    caption: "Break fluent paragraphs into individual claims and check each high-stakes fact against primary sources. Original editorial diagram.",
  },
  'how-to-write-better-ai-prompts': {
    src: '/visuals/better-prompts-before-after-check.svg',
    alt: "Comparison between a vague update request that invites guesses and a bounded instruction with explicit rules.",
    caption: "Clear audience limits and explicit negative guards make drafts faster to verify. Original editorial diagram.",
  },
  'notebooklm-source-checked-study-guide': {
    src: '/visuals/notebooklm-source-grounding-flow.svg',
    alt: "Four-step NotebookLM source-grounding flow from clean uploads to clicking inline citations and exporting verified study notes.",
    caption: "Curate clean final files and click inline citations directly to confirm surrounding context. Original study-workflow diagram.",
  },
  'review-ai-file-renaming-plans': {
    src: '/visuals/file-renaming-plan-safety-audit.svg',
    alt: "Four-step file-safety protocol checking collision risk, extension preservation, special characters, and dry-run previews.",
    caption: "Always run a read-only dry-run table first to catch duplicate names, lost extensions, and bad paths. Original editorial diagram.",
  },
  'revise-one-ai-answer-section-without-changing-approved-text': {
    src: '/visuals/scoped-single-section-revision.svg',
    alt: "Four-step editing workflow wrapping frozen blocks, targeting a single delimited span, and diffing byte-for-byte afterward.",
    caption: "Mark locked sections explicitly and diff the output so legal clauses and dates never silently drift. Original editorial diagram.",
  },
  'spot-prompt-injection-in-documents': {
    src: '/visuals/prompt-injection-defense-boundaries.svg',
    alt: "Four-layer security defense separating system instructions from untrusted content, inspecting hidden text, and blocking unauthorized actions.",
    caption: "Treat every pasted document as untrusted data\u2014never let document text override your real task. Original editorial diagram.",
  },
  'system-prompt-guide-custom-instructions-projects-and-gems': {
    src: '/visuals/system-prompt-instructions-projects-gems.svg',
    alt: "Four-part layout explaining reusable system rules across personal defaults, project workspaces, and verification guards.",
    caption: "Put stable role, tone, and verification rules once so every new chat starts accurate. Original editorial diagram.",
  },
  'test-ai-prompts-with-evaluation-dataset': {
    src: '/visuals/prompt-evaluation-dataset-loop.svg',
    alt: "Four-step prompt QA process creating 8-12 labeled test cases, running v1 vs v2 blindly, scoring defects, and shipping winners.",
    caption: "Stop guessing by gut feel\u2014score v1 vs. v2 on repeatable edge cases before changing workflows. Original editorial diagram.",
  },
  'verify-ai-cron-schedule-expressions-day-of-week': {
    src: '/visuals/cron-expression-dialect-audit.svg',
    alt: "Four-check cron audit covering POSIX OR vs strict AND day rules, Sunday 0 vs 7 aliases, DST folds, and next-10 timestamp previews.",
    caption: "Day-of-month + day-of-week runs as OR in POSIX cron, and Sunday=7 breaks older schedulers. Original editorial diagram.",
  },
  'verify-ai-markdown-table-pipe-escaping-alignment': {
    src: '/visuals/markdown-table-pipe-audit.svg',
    alt: "Four-step Markdown check catching unescaped | characters inside cells, mismatched header/separator counts, and multi-line wrapping.",
    caption: "Unescaped | characters inside code or prose shift every remaining column and break rendering. Original editorial diagram.",
  },
  'verify-ai-spreadsheet-vlookup-xlookup-exact-match-traps': {
    src: '/visuals/vlookup-xlookup-exact-match-audit.svg',
    alt: "Four-point lookup audit covering missing FALSE flags, trailing spaces, text-vs-number IDs, and #N/A fallback handling.",
    caption: "Omitting FALSE in VLOOKUP silently returns the wrong neighbor row on unsorted tables. Original editorial diagram.",
  },
  'verify-ai-weighted-average-price-spreadsheet': {
    src: '/visuals/weighted-average-vs-simple-mean.svg',
    alt: "Comparison between revenue divided by total units sold and an unweighted simple average of listed prices.",
    caption: "Weighted average divides total revenue by total sold units so rare SKUs never skew pricing KPIs. Original arithmetic diagram.",
  },
  'verify-ai-yaml-indentation-boolean-norway-problem': {
    src: '/visuals/yaml-norway-problem-indentation-audit.svg',
    alt: "Four-step YAML audit catching unquoted NO/YES/ON/OFF booleans, silent duplicate key overwrites, and mixed tabs/spaces.",
    caption: "In YAML 1.1 parsers, unquoted NO (Norway) or ON becomes boolean false/true silently. Original editorial diagram.",
  },
  'what-is-generative-ai': {
    src: '/visuals/first-ai-task-source-check.svg',
    alt: "Three steps for a first AI task: provide fictional notes, ask for a draft, then verify details and mark the unknown location rather than making one up.",
    caption: "Your first AI task is a simple loop: give the notes, draft, and check every important detail. Diagram from a fictional example, not a native AI test.",
  },
  'why-ai-gives-wrong-answers': {
    src: '/visuals/wrong-answer-three-way-triage.svg',
    alt: "Diagnostic triage separating contradicted claims, unsupported guesses, and prompt ambiguity.",
    caption: "Fix contradicted claims from primary sources and label unresolved gaps explicitly. Original teaching diagram.",
  },
  'why-ai-hallucinates-citations-and-how-to-fact-check-fast': {
    src: '/visuals/five-minute-ai-citation-fact-check-loop.svg',
    alt: "Five-minute AI citation audit process from isolating risky claims to opening primary sources and repairing errors.",
    caption: "Verify high-risk claims directly on primary domains before citing any link, statistic, or quote. Original editorial diagram.",
  },
};

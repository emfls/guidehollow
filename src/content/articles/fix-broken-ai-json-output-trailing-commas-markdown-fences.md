---
title: "How to Fix Broken AI JSON Output: Markdown Fences, Trailing Commas, and Smart Quotes"
description: "Diagnose the six most common reasons ChatGPT, Claude, or Gemini returns JSON that fails JSON.parse(), repair payloads locally, and harden your prompts for strict output."
slug: "fix-broken-ai-json-output-trailing-commas-markdown-fences"
category: "troubleshooting"
tags: ["json", "troubleshooting", "structured-output", "developers", "validation"]
publishedDate: "2026-12-23"
updatedDate: "2026-12-23"
sources: [{"title": "RFC 8259 — The JavaScript Object Notation (JSON) Data Interchange Format", "url": "https://datatracker.ietf.org/doc/html/rfc8259"}, {"title": "Anthropic Documentation — Prompt Engineering Overview", "url": "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"}, {"title": "OpenAI Help Center — Best Practices for Prompt Engineering", "url": "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"}]
draft: false
author: "GuideHollow Editorial"
featured: false
---

You ask an AI model to return clean JSON so you can paste it into a script, webhook, or spreadsheet importer—and `JSON.parse()` immediately crashes with `Unexpected token` on line 1. The payload looks almost right to a human eye, which makes tracking down a single curly quote or trailing comma surprisingly frustrating.

When you need a fast fix right now, paste the raw response into our free [AI JSON Output Cleaner &amp; Validator](/tools/json-schema-cleaner/) to strip wrappers, repair common syntax errors, and inspect every field locally in your browser. Then use the checklist below to stop the same errors from repeating.

## The Six Most Common AI JSON Syntax Failures

Strict JSON (RFC 8259) is far less forgiving than JavaScript or Python dictionaries. Language models trained heavily on Markdown docs and Python code routinely slip six non-JSON patterns into outputs:

| Failure Pattern | Broken Example | Why `JSON.parse()` Fails | Automatic &amp; Prompt Fix |
| --- | --- | --- | --- |
| **Markdown Code Fences + Prose** | ````Here is your JSON: ```json {...}``` ```` | Backticks and intro sentences are not valid JSON tokens | Extract only the fenced block or outermost `{...}` / `[...]` |
| **Trailing Commas** | `{"tags": ["a", "b",],}` | Legal in JavaScript and Python, strictly forbidden in RFC 8259 JSON | Strip commas immediately preceding `}` or `]` |
| **Python Booleans / `None`** | `{"active": True, "note": None}` | JSON requires lowercase `true`, `false`, and `null` | Convert exact token values and specify strict RFC 8259 JSON |
| **Typographic Smart Quotes** | `{“id”: “A-10”}` | Curly quotes `“` `”` are Unicode punctuation, not ASCII `"` | Normalize typographic quotes to straight ASCII double quotes |
| **Inline `//` Comments** | `// total items` inside object | JSON does not allow comments of any kind | Strip comment lines and forbid comments in your prompt |
| **Truncated Output (`max_tokens`)** | Missing final `]}` | Response hit output token cap mid-object | Raise output limit, paginate batches, or request compact keys |

## How to Prevent Broken JSON at the Prompt and API Layer

Cleaning output after the fact works great for ad-hoc tasks, but automated pipelines should prevent malformed JSON before it happens:

1. **Use native Structured Outputs / JSON Schema mode whenever your API supports it:** Constrained decoding guarantees syntactically valid JSON matching your declared schema keys instead of hoping prose instructions are obeyed.
2. **Require `null` for missing values instead of omitting or inventing fields:** See our dedicated guide on [getting valid JSON without inventing missing data](/guides/ai-valid-json-without-inventing-data/).
3. **Provide one realistic example with an explicit `null` field:** Models mirror exact punctuation and key names far more reliably when shown one clean example alongside a schema rule.
4. **Always validate semantics after syntax:** Even after `JSON.parse()` passes, verify data types (string `"120"` vs. number `120`), required enum values, and date formats using a strict validator such as Pydantic or Zod.

## Copy-Ready Strict JSON Prompt Guard

```text
Return ONLY a single raw RFC 8259 JSON object.
Rules:
- Do not wrap the output in Markdown code fences (no ```json).
- Do not include introductory prose, trailing explanations, or // comments.
- Use standard double quotes, lowercase true/false/null, and zero trailing commas.
- If a field is missing from the source text, set its value to null rather than guessing.
```

Test any repaired output immediately inside our [AI JSON Output Cleaner &amp; Validator](/tools/json-schema-cleaner/), or read our deeper engineering walkthrough on [Few-Shot Prompt Engineering for Deterministic Pydantic and JSON Schema Compliance](/prompts/few-shot-schema-validation-pydantic-json/).

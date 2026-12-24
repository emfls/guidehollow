export interface JsonFieldSummary {
  key: string;
  type: string;
  preview: string;
}

export interface JsonCleanResult {
  valid: boolean;
  formatted: string;
  minified: string;
  fixesApplied: string[];
  errorMessage?: string;
  rootType?: string;
  itemCount?: number;
  maxDepth?: number;
  fields: JsonFieldSummary[];
}

function measureDepth(value: unknown, depth = 1): number {
  if (Array.isArray(value)) {
    return value.length ? Math.max(...value.map(v => measureDepth(v, depth + 1))) : depth;
  }
  if (value && typeof value === 'object') {
    const vals = Object.values(value as Record<string, unknown>);
    return vals.length ? Math.max(...vals.map(v => measureDepth(v, depth + 1))) : depth;
  }
  return depth;
}

function summarizeType(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return `array (${value.length})`;
  return typeof value;
}

function previewValue(value: unknown): string {
  if (value === null) return 'null';
  if (typeof value === 'string') return value.length > 48 ? `"${value.slice(0, 45)}..."` : `"${value}"`;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (Array.isArray(value)) return `[${value.length} item${value.length === 1 ? '' : 's'}]`;
  return `{${Object.keys(value as Record<string, unknown>).length} keys}`;
}

/**
 * Strips common LLM JSON wrapper mistakes locally: markdown code fences, prose wrappers,
 * smart quotes, single-line // comments, trailing commas, and Python True/False/None literals.
 */
export function cleanAndValidateAiJson(rawInput: string): JsonCleanResult {
  const fixesApplied: string[] = [];
  let text = rawInput.trim();

  if (!text) {
    return { valid: false, formatted: '', minified: '', fixesApplied, errorMessage: 'Paste JSON or an AI response containing JSON to inspect.', fields: [] };
  }

  // 1. Extract fenced markdown block if present
  const fenceMatch = text.match(/```(?:json|jsonc|javascript|js)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    text = fenceMatch[1].trim();
    fixesApplied.push('Removed Markdown code fences (```json ... ```)');
  } else {
    // Strip leading/trailing commentary outside outermost { ... } or [ ... ]
    const firstBrace = text.search(/[\{\[]/);
    const lastObj = text.lastIndexOf('}');
    const lastArr = text.lastIndexOf(']');
    const lastBrace = Math.max(lastObj, lastArr);
    if (firstBrace > 0 || (lastBrace >= 0 && lastBrace < text.length - 1)) {
      if (firstBrace >= 0 && lastBrace > firstBrace) {
        text = text.slice(firstBrace, lastBrace + 1);
        fixesApplied.push('Trimmed surrounding prose outside the JSON object/array');
      }
    }
  }

  // 2. Replace curly/smart quotes
  if (/[\u201C\u201D\u2018\u2019]/.test(text)) {
    text = text.replace(/[\u201C\u201D]/g, '"').replace(/[\u2018\u2019]/g, "'");
    fixesApplied.push('Normalized typographic smart quotes to ASCII quotes');
  }

  // 3. Remove full-line // comments
  if (/^\s*\/\/.*$/m.test(text)) {
    text = text.replace(/^\s*\/\/.*$/gm, '');
    fixesApplied.push('Stripped JavaScript-style // comment lines');
  }

  // 4. Replace Python booleans/None outside quoted strings (simple token boundary check)
  const pyReplaced = text.replace(/(:\s*)(True|False|None)(\s*[,}\]])/g, (_, pre, lit, post) => {
    const map: Record<string, string> = { True: 'true', False: 'false', None: 'null' };
    return `${pre}${map[lit]}${post}`;
  });
  if (pyReplaced !== text) {
    text = pyReplaced;
    fixesApplied.push('Converted Python literals (True/False/None) to JSON (true/false/null)');
  }

  // 5. Remove trailing commas before } or ]
  const commaFixed = text.replace(/,(\s*[}\]])/g, '$1');
  if (commaFixed !== text) {
    text = commaFixed;
    fixesApplied.push('Removed trailing commas before closing brackets');
  }

  try {
    const parsed: unknown = JSON.parse(text);
    const formatted = JSON.stringify(parsed, null, 2);
    const minified = JSON.stringify(parsed);
    const rootType = summarizeType(parsed);
    const maxDepth = measureDepth(parsed);
    let itemCount = 1;
    const fields: JsonFieldSummary[] = [];

    if (Array.isArray(parsed)) {
      itemCount = parsed.length;
      const sampleObj = parsed.find(x => x && typeof x === 'object' && !Array.isArray(x)) as Record<string, unknown> | undefined;
      if (sampleObj) {
        for (const [k, v] of Object.entries(sampleObj)) {
          fields.push({ key: k, type: summarizeType(v), preview: previewValue(v) });
        }
      }
    } else if (parsed && typeof parsed === 'object') {
      const entries = Object.entries(parsed as Record<string, unknown>);
      itemCount = entries.length;
      for (const [k, v] of entries) {
        fields.push({ key: k, type: summarizeType(v), preview: previewValue(v) });
      }
    }

    return {
      valid: true,
      formatted,
      minified,
      fixesApplied,
      rootType,
      itemCount,
      maxDepth,
      fields,
    };
  } catch (err) {
    return {
      valid: false,
      formatted: text,
      minified: '',
      fixesApplied,
      errorMessage: err instanceof Error ? err.message : String(err),
      fields: [],
    };
  }
}

export interface ModelRate {
  id: string;
  provider: string;
  name: string;
  tier: string;
  inputPerMillion: number;
  outputPerMillion: number;
  contextNote: string;
}

export const MODEL_RATES: readonly ModelRate[] = [
  { id: 'gpt-4-1', provider: 'OpenAI', name: 'GPT-4.1', tier: 'Flagship', inputPerMillion: 2.0, outputPerMillion: 8.0, contextNote: 'General writing, code & analysis' },
  { id: 'gpt-4-1-mini', provider: 'OpenAI', name: 'GPT-4.1 mini', tier: 'Fast / Budget', inputPerMillion: 0.4, outputPerMillion: 1.6, contextNote: 'High-volume summaries & routing' },
  { id: 'claude-sonnet', provider: 'Anthropic', name: 'Claude Sonnet', tier: 'Flagship', inputPerMillion: 3.0, outputPerMillion: 15.0, contextNote: 'Long documents, tone & code' },
  { id: 'claude-haiku', provider: 'Anthropic', name: 'Claude Haiku', tier: 'Fast / Budget', inputPerMillion: 0.8, outputPerMillion: 4.0, contextNote: 'Fast extraction & classification' },
  { id: 'gemini-pro', provider: 'Google', name: 'Gemini 2.5 Pro', tier: 'Flagship', inputPerMillion: 1.25, outputPerMillion: 10.0, contextNote: 'Large context & research synthesis' },
  { id: 'gemini-flash', provider: 'Google', name: 'Gemini 2.5 Flash', tier: 'Fast / Budget', inputPerMillion: 0.15, outputPerMillion: 0.6, contextNote: 'Ultra-low-cost batch workloads' },
];

export interface TextMetrics {
  characters: number;
  words: number;
  estimatedTokens: number;
  nonAsciiCharacters: number;
}

/**
 * Deterministic browser-local token heuristic.
 * English prose averages ~4 chars/token (or ~1.33 tokens/word); CJK & symbol-heavy text
 * consumes ~1.2-1.8 tokens per non-ASCII character. We blend both cleanly.
 */
export function estimateTextTokens(text: string): TextMetrics {
  const trimmed = text.trim();
  if (!trimmed) {
    return { characters: 0, words: 0, estimatedTokens: 0, nonAsciiCharacters: 0 };
  }
  const characters = text.length;
  const words = trimmed.split(/\s+/).filter(Boolean).length;
  const nonAsciiCharacters = (text.match(/[^\x00-\x7F]/g) || []).length;
  const asciiChars = characters - nonAsciiCharacters;
  const asciiTokens = Math.ceil(asciiChars / 4);
  const nonAsciiTokens = Math.ceil(nonAsciiCharacters * 1.4);
  const wordEstimate = Math.ceil(words * 1.33);
  const estimatedTokens = Math.max(1, Math.round((asciiTokens + nonAsciiTokens) * 0.65 + wordEstimate * 0.35));
  return { characters, words, estimatedTokens, nonAsciiCharacters };
}

export interface ModelCostRow {
  model: ModelRate;
  perRequestUsd: number;
  monthlyUsd: number;
  annualUsd: number;
}

export function calculateMonthlyCosts(
  inputTokens: number,
  outputTokens: number,
  monthlyRequests: number,
): ModelCostRow[] {
  const safeIn = Math.max(0, Number.isFinite(inputTokens) ? inputTokens : 0);
  const safeOut = Math.max(0, Number.isFinite(outputTokens) ? outputTokens : 0);
  const safeReq = Math.max(0, Number.isFinite(monthlyRequests) ? monthlyRequests : 0);
  return MODEL_RATES.map(model => {
    const perRequestUsd = (safeIn * model.inputPerMillion + safeOut * model.outputPerMillion) / 1_000_000;
    const monthlyUsd = perRequestUsd * safeReq;
    return {
      model,
      perRequestUsd,
      monthlyUsd,
      annualUsd: monthlyUsd * 12,
    };
  });
}

export function formatUsd(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return '$0.00';
  if (amount < 0.01) return '$' + amount.toFixed(5);
  if (amount < 1) return '$' + amount.toFixed(3);
  return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

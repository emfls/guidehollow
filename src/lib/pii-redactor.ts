export interface RedactionOptions {
  emails: boolean;
  phones: boolean;
  secrets: boolean;
  cards: boolean;
  ssn: boolean;
  ips: boolean;
  customTerms: string[];
}

export interface RedactionMapping {
  token: string;
  category: string;
  original: string;
}

export interface RedactionResult {
  redactedText: string;
  mappings: RedactionMapping[];
  countsByCategory: Record<string, number>;
  totalRedactions: number;
}

const DEFAULT_OPTIONS: RedactionOptions = {
  emails: true,
  phones: true,
  secrets: true,
  cards: true,
  ssn: true,
  ips: true,
  customTerms: [],
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function redactSensitiveText(input: string, partialOptions: Partial<RedactionOptions> = {}): RedactionResult {
  const opts: RedactionOptions = { ...DEFAULT_OPTIONS, ...partialOptions };
  const mappings: RedactionMapping[] = [];
  const countsByCategory: Record<string, number> = {};
  const valueToToken = new Map<string, string>();
  let totalRedactions = 0;

  function tokenFor(category: string, prefix: string, match: string): string {
    const key = `${prefix}::${match}`;
    const existing = valueToToken.get(key);
    if (existing) {
      totalRedactions++;
      countsByCategory[category] = (countsByCategory[category] ?? 0) + 1;
      return existing;
    }
    const nextIdx = mappings.filter(m => m.category === category).length + 1;
    const token = `[${prefix}_${nextIdx}]`;
    valueToToken.set(key, token);
    mappings.push({ token, category, original: match });
    countsByCategory[category] = (countsByCategory[category] ?? 0) + 1;
    totalRedactions++;
    return token;
  }

  let text = input;

  // 1. High-risk API keys & bearer secrets first so sub-patterns never clip them
  if (opts.secrets) {
    const secretRe = /\b(?:sk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AIza[0-9A-Za-z_-]{20,}|AKIA[0-9A-Z]{16}|xox[baprs]-[0-9A-Za-z-]{12,})\b/g;
    text = text.replace(secretRe, m => tokenFor('API Keys & Secrets', 'SECRET', m));
  }

  // 2. Emails
  if (opts.emails) {
    const emailRe = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
    text = text.replace(emailRe, m => tokenFor('Email Addresses', 'EMAIL', m));
  }

  // 3. Payment card numbers (13-19 digits with optional spaces/dashes)
  if (opts.cards) {
    const cardRe = /\b(?:\d[ -]?){13,19}\b/g;
    text = text.replace(cardRe, m => {
      const digits = m.replace(/\D/g, '');
      if (digits.length < 13 || digits.length > 19) return m;
      return tokenFor('Card / Account Numbers', 'CARD', m);
    });
  }

  // 4. US SSN / hyphenated national IDs (###-##-####)
  if (opts.ssn) {
    const ssnRe = /\b\d{3}-\d{2}-\d{4}\b/g;
    text = text.replace(ssnRe, m => tokenFor('Government IDs', 'GOV_ID', m));
  }

  // 5. IPv4 addresses
  if (opts.ips) {
    const ipRe = /\b(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g;
    text = text.replace(ipRe, m => tokenFor('IP Addresses', 'IP', m));
  }

  // 6. Phone numbers (US/International formats)
  if (opts.phones) {
    const phoneRe = /(?<!\w)(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)|\d{2,4})[\s.-]\d{3,4}[\s.-]\d{4}(?!\w)/g;
    text = text.replace(phoneRe, m => tokenFor('Phone Numbers', 'PHONE', m));
  }

  // 7. Custom names / company names (longest first)
  const cleanTerms = [...new Set(opts.customTerms.map(t => t.trim()).filter(t => t.length >= 2))]
    .sort((a, b) => b.length - a.length);
  for (const term of cleanTerms) {
    const termRe = new RegExp(escapeRegExp(term), 'gi');
    text = text.replace(termRe, m => tokenFor('Custom Names / Entities', 'ENTITY', m));
  }

  return { redactedText: text, mappings, countsByCategory, totalRedactions };
}

export function restoreRedactedText(aiDraft: string, mappings: readonly RedactionMapping[]): string {
  let restored = aiDraft;
  for (const entry of mappings) {
    restored = restored.split(entry.token).join(entry.original);
  }
  return restored;
}

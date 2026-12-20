/** January 2027 outcome-first experiment: compact line above **What it does:** */

export const BRIEF_METADATA_LINE_MAX_CHARS = 45;

const EM_EN_DASH = /[\u2013\u2014]|–|—/;

/** Valid `Category · Stack / Compat` metadata (single line, middot, no em/en dash). */
export function isValidBriefMetadataLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.includes("\n")) return false;
  if (trimmed.length > BRIEF_METADATA_LINE_MAX_CHARS) return false;
  if (!trimmed.includes("·")) return false;
  if (EM_EN_DASH.test(trimmed)) return false;
  if (/\*\*/.test(trimmed)) return false;
  return true;
}

export function extractLeadingMetadataLine(brief: string): string | null {
  const idx = brief.indexOf("**What it does:**");
  if (idx < 0) return null;
  const leading = brief.slice(0, idx).trim();
  if (!leading) return null;
  if (leading.includes("\n\n")) return null;
  const lines = leading.split("\n").map((l) => l.trim()).filter(Boolean);
  if (lines.length !== 1) return null;
  const line = lines[0]!;
  return isValidBriefMetadataLine(line) ? line : null;
}

/**
 * Markdown renderers collapse a single `\n` (marked breaks:false). Use a blank line
 * between metadata and **What it does:** so web pages show two lines.
 */
export function expandBriefMetadataLineBreakForDisplay(brief: string): string {
  const metadata = extractLeadingMetadataLine(brief);
  if (!metadata) return brief;
  const idx = brief.indexOf("**What it does:**");
  if (idx < 0) return brief;
  const after = brief.slice(idx);
  return `${metadata}\n\n${after}`;
}
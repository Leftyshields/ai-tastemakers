import { extractBriefSection } from "./sanitize.js";
import {
  BRIEF_METADATA_LINE_MAX_CHARS,
  isValidBriefMetadataLine,
  extractLeadingMetadataLine,
} from "./brief-metadata.js";

const HYPE_WORDS =
  /\b(empowers|seamless|powerful|lightweight)\b/i;

const BANNED_TAIL = /,\s*(using|exposing|replacing)\b/i;

/** Automated pass-bar checks when DIGEST_OUTCOME_FIRST_BLURBS is on. */
export function lintOutcomeFirstBrief(brief: string | null | undefined): string[] {
  if (!brief?.trim()) return ["brief is empty"];
  const errors: string[] = [];

  const metadata = extractLeadingMetadataLine(brief);
  if (!metadata) {
    errors.push("metadata line missing or invalid (Category · Stack / Compat, ≤45 chars, middot, no em/en dash)");
  } else if (!isValidBriefMetadataLine(metadata)) {
    errors.push(`metadata line exceeds ${BRIEF_METADATA_LINE_MAX_CHARS} chars or breaks format rules`);
  }

  const whatBody = extractBriefSection(brief, "**What it does:**");
  if (!whatBody) {
    errors.push("**What it does:** section missing");
    return errors;
  }

  if (hasWrapperOpener(whatBody)) {
    errors.push("wrapper opener in **What it does:** (e.g. \"[Name] is a…\", \"is an open-source…\", \"is a skill for…\")");
  }

  if (HYPE_WORDS.test(whatBody)) {
    errors.push("hype word in **What it does:** (empowers, seamless, powerful, lightweight)");
  }

  if (BANNED_TAIL.test(whatBody)) {
    errors.push("banned \", using/exposing/replacing…\" tail in **What it does:**");
  }

  const firstClause = whatBody.split(/[,.!?]/)[0] ?? whatBody;
  const wordCount = firstClause.trim().split(/\s+/).filter(Boolean).length;
  if (wordCount > 12) {
    errors.push(`verb-first opener too long before first comma or period (${wordCount} words, max 12)`);
  }

  return errors;
}

export function lintOutcomeFirstBriefPasses(brief: string | null | undefined): boolean {
  return lintOutcomeFirstBrief(brief).length === 0;
}

function hasWrapperOpener(whatBody: string): boolean {
  const words = whatBody.trim().split(/\s+/);
  const window = words.slice(0, 8).join(" ");
  if (/\bis\s+an?\s+open[- ]?source\b/i.test(window)) return true;
  if (/\bis\s+a\s+skill\b/i.test(window)) return true;
  if (/\bis\s+a\s+skill\s+for\b/i.test(window)) return true;
  if (/\b\S+\/\S+\s+is\s+a\b/.test(window)) return true;
  if (/\bis\s+a\s+[A-Za-z#+.][\w#+.]*\s+(?:framework|toolkit|library|CLI|server|agent|skill)\b/i.test(window)) {
    return true;
  }
  if (/^\S+\s+is\s+a\s+[A-Za-z#+.]/i.test(window)) return true;
  return false;
}
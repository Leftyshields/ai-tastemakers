/** Legacy lab home intro from `briefings/lab/index.md` (replaced on index by `lab_index.lead`; kept for tests). */
export const LAB_HOME_LEGACY_INTRO_TEXT =
  "Tastemakers reports on tools every day, evaluates them, and picks ones that could improve its own pipeline. It experiments with those choices almost automatically and publishes what happened.";

/** Visible on non-index Lab pages via `buildLabSite` brand.tagline; must not appear on lab index. */
export const LAB_HOME_HEADER_TAGLINE =
  "Public notes on how repos get picked, how pipeline changes get tested, and what readers actually engage with.";

/** Dead or Alive check post slug under `briefings/lab/posts/`. */
export const LAB_DEAD_OR_ALIVE_POST_SLUG = "dead-or-alive-december-2026";

const LAB_DEAD_OR_ALIVE_HOME_COPY =
  "A check on the open source AI projects that first showed up in the digest in June 2026: 29 of 31 are still shipping and 2 are quiet.";

export function labDeadOrAlivePostPagesHref(): string {
  return `posts/${LAB_DEAD_OR_ALIVE_POST_SLUG}.html`;
}

export function labDeadOrAlivePostPublishedUrl(siteBaseUrl: string): string {
  const base = siteBaseUrl.replace(/\/$/, "");
  return `${base}/lab/posts/${LAB_DEAD_OR_ALIVE_POST_SLUG}.html`;
}

/** Lab index spotlight directly under `.lab-home-lead` (plain view). */
export function renderLabHomeDeadOrAliveSpotlightHtml(escapeHtml: (text: string) => string): string {
  const href = labDeadOrAlivePostPagesHref();
  return `<p class="lab-home-spotlight mb-6 max-w-[42rem] font-sans text-base font-normal leading-relaxed text-stone-900 dark:text-stone-100"><strong>Dead or Alive, December 2026.</strong> ${escapeHtml(
    LAB_DEAD_OR_ALIVE_HOME_COPY,
  )} <a href="${escapeHtml(href)}" data-lab-section="posts" class="text-blue-800 underline underline-offset-2 decoration-blue-800/50 hover:decoration-blue-800 dark:text-blue-400 dark:decoration-blue-400/50 dark:hover:decoration-blue-400">See all 31 projects</a></p>`;
}

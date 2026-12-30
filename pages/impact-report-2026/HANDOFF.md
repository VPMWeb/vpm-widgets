# 2026 Impact Report: Handoff
*Status: active. Templates and demo are merged; waiting on final copy details before the CMS build*
*Last updated: 2026-12-29 · content edits applied, focus ring fixed, PR #90 merged · Last verified: 2026-12-29 (Chromium: demo served from `main` shows all three chapters, 9 story links, 28 photos, none missing; focus ring checked by keyboard; no sideways overflow at 1280 and 375px). Not checked in Safari or Firefox, on staging, or with `/vpm-ship`*
*Live vs repo: nothing is on vpm.org yet. The GitHub Pages preview matches `main` (sample copy only). The private review link has the real copy but not the 2026-12-29 focus ring fix*

## Current state
All section templates are in `sections/`, and `demo/` assembles the whole page with the theme's real styles. Real copy and photos exist only on Mike's Mac, in the gitignored `demo/content.local.json` and `demo/local-images/`; without them the demo shows sample copy. The review link and the open wording questions are in Claude's private memory (`project_impact_report_2026`), because this repo is public.

## Decisions made (and why)
- **One headline per chapter.** The opener's `h2` is the only one, and the lead story is labelled by its id. The content team asked for it, since two headlines competed.
- **"More from [pillar]" replaces "Also this year" and Read more.** The blurb titles link to the stories, so a second list wasn't needed. CSS classes are still `vpm-imp26-also__*`.
- **Feature chapters, not standard CMS sections,** so the main stories lead, as in the print report.
- **Award numbers are static.** No count-up animation.
- **Ads are their own builder rows or columns,** never inside a Code Block. Phone ad sizes in the demo are assumptions.
- **Review point rejected:** the hero image placeholder isn't a bug. Section files are templates, filled in or trimmed before pasting.

## In progress / next steps
- [ ] Get the remaining copy: wording answers, reporters' job titles, photo captions, one film photo's alt text and the missing print figures.
- [ ] Decide the live URL (replace `/understanding-impact-of-vpm/` or a new page) and whether financials go on the page.
- [ ] Give the When/Then cards, beat tabs, film buttons and film strip a transparent `outline` on focus in `sections/01-hero-nav.html`. Their ring is only a `box-shadow`, which Windows High Contrast mode removes.
- [ ] In `PASTE-ORDER.md`, fix "stat callouts beside the paragraphs" (stats are now a row under the lede) and say to change `aria-labelledby` along with the ids when retargeting block 6.
- [ ] In `sections/08-more-from.html`, swap the default `https://www.vpm.org/` link for an obvious placeholder, so a missed link can't ship.
- [ ] Before pasting, fill the hero `<img>` or delete `.vpm-imp26-hero__media`.
- [ ] Run `/vpm-ship impact-report-2026`, then a paste test on staging.
- [ ] Take the review link down after sign-off.

## Gotchas / things that will bite you
- **The repo is public.** No report copy, figures, donor names, photos or review link in commits, including this file.
- **Copied tokens can depend on other tokens.** The new `--shadow-focus` did nothing until `--vpm-blue-500` was copied too.
- **Test focus rings with real Tab presses in Playwright.** The Claude browser pane doesn't show keyboard focus.
- **In a new worktree,** symlink `content.local.json` and `local-images` from the main checkout. The `local-images` link shows as untracked, so stage files by name.
- Templates default to Education. Retarget the pillar modifier, the `-education-` ids and `aria-labelledby` together.
- Reviewed 2026-12-29, after the merge, by Claude, Codex and agy (Gemini). No confirmed blockers; accepted points are in the list above.

## Key files
- `PASTE-ORDER.md`: block order and section ids for the CMS
- `README.md`: files, demo and behavior
- `sections/01-hero-nav.html`: the whole stylesheet and script
- `demo/demo.js`: fills the templates from the content JSON

## Session log
- 2026-12-29: focus ring matched to the new token, checked against `main`, PR #90 merged
- 2026-12-28: content edits applied, review link updated
- 2026-12 (earlier): scaffold, demo, three pillar chapters, ad slots, timeline photos

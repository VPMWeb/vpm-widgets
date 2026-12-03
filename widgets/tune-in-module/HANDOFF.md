# Tune-in Module — Handoff
*Status: active — merged to main (PR #78); span-size fix on `tune-in-module-ship-fixes`; not yet pasted on staging or vpm.org*
*Last updated: 2026-12-03 · Pre-ship checklist run by hand (the built-in `/ship` shadowed ours) · Last verified: 2026-12-03 — full checklist passed after one fix: ship-lint, hostile CSS, keyboard, 320px, contrast, console, CMS harness, WebKit at 1600/760/375px*
*Live vs repo: staging still has the 2026-11-17 version; re-paste after this branch merges*

## Current state
`widgets/tune-in-module/` is a single-file, no-JS WordPress HTML block: a VPM dark-blue band with a Watch group (VPM PBS, PBS Kids, VPM on YouTube, All VPM channels), a Listen group (Podcasts, Past music shows; live streams removed 2026-12-02) and a "TV and radio schedules" link. It merges the old `watch-page-header` and `listen-stream-bar`. `/ship` passed (harness, hostile CSS, keyboard, WebKit) before the later label/size/dot changes; each later change was re-linted and re-measured, but the full harness was not re-run after #61–#64.

## Decisions made (and why)
- **"All VPM channels" replaces "More PBS channels" (2026-12-02)** — the old link went to pbs.org/livestream, which makes visitors pick a station. `video.vpm.org/livestream/` is VPM's own live guide (WCVE HDTV, VPM Plus, Create, PBS Kids and more). Link changed, so GA4 history for this button restarts.
- **Visual refresh (2026-12-02)** — Mark found the outlined-button band too utilitarian. Added the brand's diagonal-line texture on a blue-900 intro panel, display-face group headings with icon tiles, and solid blue-600 buttons with a group-colored left edge. Watch = light blue, Listen = yellow is a local choice (pillar colors map to News/Arts/Education, not Watch/Listen). Class names kept for GA4 continuity. Also folded in three hardening items: `clip-path` on the sr text, `aria-hidden` arrow, schedules link in the reduced-motion reset.
- **Text buttons, not image tiles** — the module sits above a show list and must stay short; tile images said less than labels.
- **Container queries, not viewport media queries** — a sidebar copy on a wide screen overflowed under media queries.
- **Every button 52px (room for two lines)** — wrapped labels made rows uneven; uniform height beats avoiding every wrap. Costs ~60px of height on phones.
- **No live dots or legend** — labels already identify the stations; the dots needed a legend, ate label width and caused most alignment bugs.
- **Labels use vpm.org's own names** (VPM News 88.9, VPM Music, Past music shows) so outsiders understand them.
- **No tracking code** — GA4's existing `click` event already logs `link_classes` + `link_url`; report on `click` where Link classes contains `vpm-tunein`. Renaming those classes breaks report continuity.
- **Live radio buttons removed (2026-12-02)** — the vpm.org header already has an in-page player plus a Radio Streams button, and the band's bit.ly links opened raw MP3s off-site. Listen now holds on-demand links only. **Watch links open new tab, Listen links same tab** (matches originals).
- **Live tags** (red-700, 6.45:1) mark links that open a live stream: PBS Kids, All VPM channels.
- **Phone view hides the "Tune in to VPM" h2 visually** (kept for screen readers) — three stacked headings above the buttons was too much.

## In progress / next steps
- [ ] Decide placement on vpm.org/shows (below the "Shows" heading, or a sidebar) by viewing it on staging; both widths pass.
- [ ] Paste `<section class="vpm-tunein">…</section>` from `index.html` into a WordPress Custom HTML block on vpm.org/shows.
- [x] Pre-ship checklist re-run 2026-12-03 (by hand). One fail fixed: a host `span{font-size}` rule resized "to VPM" and the schedules arrow.
- [ ] Click through All VPM channels signed out: the video site showed a "Continue Without Passport" prompt; confirm channels play without Passport.
- [ ] Check the header player is visible on phones; if it collapses, a placement without live radio links may need them back.
- [ ] Small hardening PR from the end-of-session review (Codex + agy): done in the 2026-12-02 refresh; checklist re-run 2026-12-03.
- [ ] Later: consider replacing the Watch and Listen page headers with this widget.

## Gotchas / things that will bite you
- vpm.org returns 403 to curl; use a real browser to inspect it.
- "Washed-out" button colours in an editor screenshot were not from the theme (vpm.org has no global link hover/opacity rule); judge on the front-end preview, not the editor.
- The staging test post's console error ("Unexpected token '<'") comes from the newsletter signup block (doubled `<script>` tag), not this widget. No live vpm.org page has it; the source is an old snippet file in the `newsletter-signup` repo (fix: mhdesigns98/newsletter-signup PR #6, unmerged as of 2026-11-17).
- **Paste as an admin.** WordPress strips the inline `<style>` from Custom HTML blocks saved by anyone without the `unfiltered_html` capability (Editors/Authors by default), leaving the band unstyled. If an editor later re-saves the post, check the styles survived.
- The old `/listen/stream?channel=…` player URLs from the Brightspot era now 404.

Review: multi-model (Codex + agy, 2026-11-17) on the full widget diff. Rejected as checked: uneven heights with `grid-auto-rows` (measured 52px for every button, wrapped or not), `clip: rect(0 0 0 0)` "invalid" (browsers accept it; hidden text measured working), `wpautop` breaking the style block (Custom HTML blocks aren't auto-paragraphed; staging rendered correctly), container-query fallback (supported in all current browsers).

## Key files
- `widgets/tune-in-module/index.html` — the widget; paste only the `<section>` block.
- `widgets/tune-in-module/README.md` — usage, GA4 reporting recipe.
- Staging test post: `https://stg-vpmnews-staging.kinsta.cloud/uncategorized/2026-11-17/test-preferred-source-widget/`

## Session log
- 2026-12-02/03: Visual refresh (textured intro, icon headings, solid buttons, Live tags), Listen trimmed to on-demand, All VPM channels link (PR #78). Checklist run by hand afterwards; span-size fix.
- 2026-11-17: Evaluated merging Watch + Listen headers; built, critiqued (Codex), shipped; GA4 attributes added then dropped for existing click tracking; relabelled for outsiders; equal-height buttons; centered labels; removed live dots. PRs #58–#64 merged.

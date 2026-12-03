# Tune-in Module — Handoff
*Status: active — merged to main (PRs #78, #80); not yet pasted on staging or vpm.org*
*Last updated: 2026-12-03 · Visual refresh, Live tags, on-demand Listen, checklist run by hand · Last verified: 2026-12-03 — full VPM checklist passed after one fix: ship-lint, hostile CSS, keyboard, 320px, contrast, console, CMS harness, WebKit at 1600/760/375px*
*Live vs repo: diverged — staging test post still has the 2026-11-17 outlined-button version; vpm.org has nothing yet. Re-paste from main.*

## Current state
`widgets/tune-in-module/` is a single-file, no-JS WordPress HTML block: a VPM dark-blue band with a Watch group (VPM PBS, PBS Kids, VPM on YouTube, All VPM channels), a Listen group (Podcasts, Past music shows; live streams removed 2026-12-02) and a "TV and radio schedules" link. It merges the old `watch-page-header` and `listen-stream-bar`. Look: textured blue-900 intro panel bleeding to the band's left edge, condensed Watch/Listen headings with icon tiles, solid blue buttons with a group-colored left edge, red "Live" tags on the buttons' top edge. The full VPM checklist passed on 2026-12-03.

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
- **Live tag sits on the button's top edge, not inline** — inline, it pushed wrapped labels ("All VPM channels") off-center. Row gap is 12px so tags clear the row above.
- **Uneven gutter is intentional** — Watch has 12px extra left padding to clear the intro panel's slanted edge.
- **Inline spans set `font-size: inherit`** — a host `span{font-size}` rule otherwise resizes "to VPM" and the arrow (checklist fail, 2026-12-03).
- **Phone view hides the "Tune in to VPM" h2 visually** (kept for screen readers) — three stacked headings above the buttons was too much.

## In progress / next steps
- [ ] Decide placement on vpm.org/shows (below the "Shows" heading, or a sidebar) by viewing it on staging; both widths pass.
- [ ] Paste `<section class="vpm-tunein">…</section>` from `index.html` into a WordPress Custom HTML block on vpm.org/shows.
- [x] Pre-ship checklist re-run 2026-12-03 (by hand). One fail fixed: a host `span{font-size}` rule resized "to VPM" and the schedules arrow.
- [ ] Click through All VPM channels signed out: the video site showed a "Continue Without Passport" prompt; confirm channels play without Passport.
- [ ] Check the header player is visible on phones; if it collapses, a placement without live radio links may need them back.
- [x] Small hardening PR from the end-of-session review (Codex + agy): done in the 2026-12-02 refresh; checklist re-run 2026-12-03.
- [ ] Small hardening from the 2026-12-03 review, then re-run `/vpm-ship tune-in-module`: remove the 4 blank lines inside `<style>` (cheap insurance in case `wpautop` ever runs); drop the unused `--vpm-blue-800`; give `.vpm-tunein__live` a `1px solid transparent` border so it stays boxed in Windows High Contrast; check whether a focused top-row button's 5px focus ring overlaps the Live tag below it, and the tags at 200% text zoom.
- [ ] Later: consider replacing the Watch and Listen page headers with this widget.

## Gotchas / things that will bite you
- vpm.org returns 403 to curl; use a real browser to inspect it.
- "Washed-out" button colours in an editor screenshot were not from the theme (vpm.org has no global link hover/opacity rule); judge on the front-end preview, not the editor.
- The staging test post's console error ("Unexpected token '<'") comes from the newsletter signup block (doubled `<script>` tag), not this widget. No live vpm.org page has it; the source is an old snippet file in the `newsletter-signup` repo (fix: mhdesigns98/newsletter-signup PR #6, unmerged as of 2026-11-17).
- **Paste as an admin.** WordPress strips the inline `<style>` from Custom HTML blocks saved by anyone without the `unfiltered_html` capability (Editors/Authors by default), leaving the band unstyled. If an editor later re-saves the post, check the styles survived.
- **The pre-ship command is now `/vpm-ship`** (renamed 2026-12-03). Claude Code's built-in `/ship` is a different thing (review + PR watch) and blocks the browser while it watches; it never runs the VPM checklist.
- Playwright's WebKit is installed (2026-12-03) for the Safari check: `npx playwright screenshot --browser=webkit …`. The local test page doesn't load web fonts, so WebKit renders Helvetica.
- The old `/listen/stream?channel=…` player URLs from the Brightspot era now 404.

Review: multi-model (Codex + agy, 2026-12-03) on the session diff. Rejected as checked: `box-sizing`/`height:100%` overflow (the band already sets `border-box` and inherits it), `:focus-visible` fallback and container-query fallback (supported in all current browsers), Live tag overlapping wrapped text (measured clear at every width), footer focus ring (6px padding, measured). Open items are below.

Review: multi-model (Codex + agy, 2026-11-17) on the full widget diff. Rejected as checked: uneven heights with `grid-auto-rows` (measured 52px for every button, wrapped or not), `clip: rect(0 0 0 0)` "invalid" (browsers accept it; hidden text measured working), `wpautop` breaking the style block (Custom HTML blocks aren't auto-paragraphed; staging rendered correctly), container-query fallback (supported in all current browsers).

## Key files
- `widgets/tune-in-module/index.html` — the widget; paste only the `<section>` block.
- `widgets/tune-in-module/README.md` — usage, GA4 reporting recipe.
- Staging test post: `https://stg-vpmnews-staging.kinsta.cloud/uncategorized/2026-11-17/test-preferred-source-widget/`

## Session log
- 2026-12-02/03: Visual refresh (textured intro, icon headings, solid buttons, Live tags), Listen trimmed to on-demand, All VPM channels link (PR #78). VPM checklist run by hand afterwards; span-size fix (PR #80). `/ship` renamed `/vpm-ship` (PR #79, claude-setup #59).
- 2026-11-17: Evaluated merging Watch + Listen headers; built, critiqued (Codex), shipped; GA4 attributes added then dropped for existing click tracking; relabelled for outsiders; equal-height buttons; centered labels; removed live dots. PRs #58–#64 merged.

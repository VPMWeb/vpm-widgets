# TV Schedule page — Handoff
*Status: active — live at vpm.org/vpm-tv-schedule/ on the Myers schedule; PBS widget kept as the backup*
*Last updated: 2026-12-31 · restyled the PBS backup; Mike had switched the page back to Myers · Last verified: 2026-12-31 — live page embeds `proweb.myersinfosys.com/wcve/day`; Myers returned 200 in under 0.2s on three checks; five channels show at an emulated phone width*
*Live vs repo: **differ on purpose.** Live has the Myers iframe; `index.html` is the restyled PBS backup, which has never been on vpm.org. Branch `vpm-widgets-tv-schedule` is local only, not pushed or merged.*

## Current state
The TV schedule page is back on the Myers ProWeb iframe, the primary option. PBS's TV Schedules (JAWS)
widget in `index.html` is the backup: it was live from 2026-12-29 while Myers' server returned 504s.
Myers blamed AI scrapers and said it was adding fixes; no confirmation of the fix is recorded here, so it
could go down again. Radio schedules on the page come from NPR Cadence and were never affected.

## Decisions made (and why)
- **Myers is primary, PBS is backup** (Mike, by 2026-12-31). Replaces the 2026-12-29 plan to stay on PBS
  until Myers confirmed a fix and held for about a week. The PBS version isn't preferred; a donor
  disliked it on mobile.
- **Own frame, filled with `document.write`.** PBS's stock embed is blank on menu arrival and overwrites
  the site's jQuery; a `srcdoc` frame breaks PBS's request URLs.
- **Restyled backup replaces the plain one** (Mike, 2026-12-31): VPM look, channel tabs and "On now" on
  phones. The plain version that was live 2026-12-29 is in git at `3aa5970`.
- **Real key kept outside the repo**, in `~/Projects/vpm/tv-schedule-private/paste-ready.html`.
  `index.html` has the placeholder `YOUR_PBS_KEY`.
- **Keep the WVPT (Harrisonburg) key.** The station is tied to the key, and PBS's default Richmond (WCVE)
  lineup lacks Plus, Kids and World. Wrong channel numbers and the provider picker are hidden with CSS.
- **Branch kept local**, by choice, 2026-12-29.

## In progress / next steps
- [ ] **Before any push:** this repo is public and `CLAUDE.md` bans committing API keys, but commit
      `3aa5970` has the PBS key in `index.html`. The current file has a placeholder, but the key is still in
      the branch's history. Rewrite that commit, or agree an exception (the key was public in the live page's source while PBS was up).
- [ ] Set up notifications for when Myers goes down (Mike is working on this). During the outage it
      returned 504s or took 18–20 seconds, so alert on slow responses as well as errors.
- [ ] If Myers fails again: paste `~/Projects/vpm/tv-schedule-private/paste-ready.html` into the page's Code
      Block HTML field, then Clear Caches.
- [x] `/vpm-ship` failures fixed and rechecked 2026-12-31 (see Gotchas for what isn't covered).
- [ ] Before it's needed, if possible: check the backup on a vpm.org test page in Chrome and on a real phone.
- [ ] OK the Google Fonts link (repo rule: outside dependencies need approval), or drop it for a system font.
- [x] The "Watch LIVE | How To Rescan Your TV" and "Today's programming on…" lines are back on the live
      page (2026-12-31).
- [ ] Optional: ask PBS station support to fix the WCVE lineup and issue a WCVE key.
- [ ] Optional hardening: add a fallback message and PBS.org link for when PBS's script fails to load
      (it's an empty box today).

## Gotchas / things that will bite you
- Myers on phones (emulated 375px, 2026-12-31): the grid scrolls sideways, long titles are cut off, and the
  "A-Z" tab overlaps the "Primetime" button.
- The PBS-specific notes below apply only when the backup is live.
- Test by clicking Schedules in the menu, not only by loading the URL. The theme's `pjax.js` swaps pages.
- Logged-out visitors can get a cached copy; use Clear Caches after any edit.
- The hiding rules and the VPM styling depend on PBS's element names. If PBS changes them, 51.x numbers and
  the Harrisonburg provider picker will reappear and parts of the look will break.
- `index.html` and `paste-ready.html` must be changed together.
- **Stuck details panel (fixed):** PBS empties the panel half a second after any grid scroll, even if a show
  has been opened since, leaving a spinner over the close button. It hit every browser and the plain version
  too. `guardDetails()` in `index.html` skips the late clean-up. It relies on PBS's `closeGridOverlay`; if PBS
  renames that, the bug comes back.
- PBS's script logs one console error (`reading 'html5'`); no effect found.
- Restyled version checked 2026-12-31: locally in Chrome's and Safari's engines, 320–1280px wide, and swapped
  into the live page in a test browser (Safari's engine only), by direct load and from a homepage link. Not
  checked: Chrome on the live page, print, Firefox, a real phone, or the Stream Player while playing.
- Known exceptions: calendar dates are 40px wide at 320px (seven don't fit at 44). On tablet and desktop the
  grid's scroll arrows are 40px tall, and Tab enters the grid at midnight, not at the current time (PBS).
- Review 2026-12-29 (Claude + Codex + agy). Codex: the committed key. agy: missing fallback, brittle CSS.
  Rejected after checking: clipped date picker, clipped phone layout, WordPress stripping backslashes.

## Key files
- `index.html` — the PBS backup, with a placeholder instead of the key
- `~/Projects/vpm/tv-schedule-private/paste-ready.html` — the same block with the key, ready to paste (not in git)
- `README.md` — why it's built this way, and the original Myers iframe

## Session log
- 2026-12-29: diagnosed the Myers outage, built and shipped the PBS replacement, fixed it for menu arrivals.
- 2026-12-31: Mike had switched the page back to Myers; confirmed it live and updated this handoff.
- 2026-12-31: restyled the PBS backup for phones and VPM's look, and moved the key out of `index.html`.
- 2026-12-31: ran `/vpm-ship`; fixed the stuck details panel, small-phone calendar, tap targets, keyboard order
  and lint exception.

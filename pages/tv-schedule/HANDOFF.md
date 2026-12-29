# TV Schedule page — Handoff
*Status: active — live at vpm.org/vpm-tv-schedule/; waiting on Myers before deciding whether to switch back*
*Last updated: 2026-12-29 · replaced the failing Myers iframe with a PBS schedule widget · Last verified: 2026-12-29 — live page: all five channels show on direct load and when arriving from the menu; date picker and search work*
*Live vs repo: page code in sync (live block matches `index.html`). Branch `vpm-widgets-tv-schedule` is local only, not pushed or merged.*

## Current state
The TV schedule page runs PBS's TV Schedules (JAWS) widget inside its own frame. It replaced the Myers
ProWeb iframe, whose server was returning 504s; Myers says AI scrapers were overloading it and is adding
fixes. Radio schedules on the page come from NPR Cadence and were never affected.

## Decisions made (and why)
- **Stay on PBS for now.** Switch back only if Myers confirms the fix, stays stable for about a week, and
  its version is actually preferred. PBS listings matched on every channel compared.
- **Own frame, filled with `document.write`.** PBS's stock embed is blank on menu arrival and overwrites
  the site's jQuery; a `srcdoc` frame breaks PBS's request URLs.
- **Keep the WVPT (Harrisonburg) key.** The station is tied to the key, and PBS's default Richmond (WCVE)
  lineup lacks Plus, Kids and World. Wrong channel numbers and the provider picker are hidden with CSS.
- **Branch kept local**, by choice, 2026-12-29.

## In progress / next steps
- [ ] **Before any push:** this repo is public and `CLAUDE.md` bans committing API keys, but commit
      `3aa5970` has the PBS key in `index.html`. Replace it with a placeholder and rewrite that commit, or
      agree an exception (the key is already visible in the live page's source).
- [ ] Decide on Myers once they report the fixes are done; test `proweb.myersinfosys.com/wcve/day` at
      several times of day. It took 18–20 seconds when it loaded at all.
- [ ] Decide whether to restore the "Watch LIVE | How To Rescan Your TV" and "Today's programming on…"
      lines, which are no longer on the live page.
- [ ] Optional: ask PBS station support to fix the WCVE lineup and issue a WCVE key.
- [ ] Optional hardening: add a fallback message and PBS.org link for when PBS's script fails to load
      (it's an empty box today).

## Gotchas / things that will bite you
- Test by clicking Schedules in the menu, not only by loading the URL. The theme's `pjax.js` swaps pages.
- Logged-out visitors can get a cached copy; use Clear Caches after any edit.
- The hiding rules depend on PBS's element names. If PBS changes them, 51.x numbers and the Harrisonburg
  provider picker will reappear.
- PBS's script logs one console error (`reading 'html5'`); no effect found.
- Not checked: print, Firefox, or a real phone (phone width was emulated). Never run through `/vpm-ship`.
- Review 2026-12-29 (Claude + Codex + agy). Codex: the committed key. agy: missing fallback, brittle CSS.
  Rejected after checking: clipped date picker, clipped phone layout, WordPress stripping backslashes.

## Key files
- `index.html` — the full block to paste into the page's Code Block HTML field
- `README.md` — why it's built this way, and the original Myers iframe

## Session log
- 2026-12-29: diagnosed the Myers outage, built and shipped the PBS replacement, fixed it for menu arrivals.

# 2026 Impact Report

The 2026 Impact Report page on vpm.org: hero, pinned jump-links nav, a Making an Impact timeline,
By the Numbers bands for each pillar, a financial report and an awards grid. Story cards, letters
and donor quotes are CMS blocks between these. Same assembly as `impact-report-2025/` (CMS section
headers own the jump-link ids), rebuilt clean under one namespace.

- **Live URL:** not decided. vpm.org/impact currently redirects to the 2025 page at
  `/understanding-impact-of-vpm/`. Decide whether 2026 replaces that page (with 2025 moved to a
  year-specific URL) or gets its own.
- **Preview:** https://vpmweb.github.io/vpm-widgets/pages/impact-report-2026/preview.html
  (needs a web server; it fetches `sections/`).
- **Shape:** sections. Paste order and section-header ids: `PASTE-ORDER.md`.
- **Namespace:** `vpm-imp26-`, wrapper `.vpm-imp26`.
- **Predecessor:** `impact-report-2025/`.

## Status: scaffold, placeholder copy only

Every `[bracketed]` string waits on the final report copy. **This repo is public**: don't commit
report copy, figures or donor names until the report is released. Keep drafts outside the repo.

Open before build-out:

- Final copy, photos (originals, not crops from the print PDF), and the 2026 awards counts, which
  aren't in the print report.
- A real vpm.org story for every timeline "Read more" link, or no link.
- Whether the financials section goes on the page, and where.

## Files

| File | Block |
|---|---|
| `sections/01-hero-nav.html` | Hero + jump links. **Carries the whole stylesheet and the page script.** Full-width Code Block. |
| `sections/02-impact-timeline.html` | Making an Impact timeline |
| `sections/03-by-the-numbers.html` | By the Numbers band, pasted once per pillar (`--news`, `--arts`, `--education`) |
| `sections/04-financials.html` | Revenue and expense bars, each row labeled in text |
| `sections/05-awards.html` | Awards grid with static final numbers |
| `preview.html` | Browser preview only, never pasted |

## Behavior

- **Nav pinning:** a Code Block is too short a parent for `position: sticky`, so the script pins
  the nav with `.is-pinned` and a spacer once it scrolls past the top (the voter-guide-2026 fix).
  It sets `scroll-padding-top` on `<html>` to the nav height + 16px so jump targets land below it.
- **Dead links:** any nav link whose section-header id isn't on the page is hidden.
- **Current section:** the link for the section at the top gets `aria-current="true"`. At the very
  bottom of the page, the last section in view wins.
- **PJAX-safe:** the script is an IIFE and marks the nav `data-imp26-ready`, so `pjax.js`
  re-running it doesn't double-bind.

Fixed relative to 2025: one namespace, no dead scrollspy code, award counts readable by screen
readers (not `aria-hidden`), no duplicate awards heading, no leaked scroll listener per visit.

Verified 2026-12-03 in the preview at desktop and 375px: no console errors, no horizontal
overflow, jump links land below the pinned nav, current-section highlighting correct including
the bottom of the page. **Not checked on vpm.org staging yet**, and not through `/vpm-ship`.

Uses widget: <!-- none yet; impact-testimonial is a candidate for the donor quotes -->

# 2026 Impact Report

The 2026 Impact Report page on vpm.org: hero, pinned jump-links nav, a Making an Impact timeline,
a financial report and an awards grid as Code Blocks. By the Numbers uses the theme's native Stats block. Story cards, letters
and donor quotes are CMS blocks between these. Same assembly as `impact-report-2025/` (CMS section
headers own the jump-link ids), rebuilt clean under one namespace.

- **Live URL:** not decided. vpm.org/impact currently redirects to the 2025 page at
  `/understanding-impact-of-vpm/`. Decide whether 2026 replaces that page (with 2025 moved to a
  year-specific URL) or gets its own.
- **Demo (whole page):** https://vpmweb.github.io/vpm-widgets/pages/impact-report-2026/demo/
  (needs a web server; it fetches `sections/` and the content file).
- **Shape:** sections. Paste order and section-header ids: `PASTE-ORDER.md`.
- **Namespace:** `vpm-imp26-`, wrapper `.vpm-imp26`.
- **Predecessor:** `impact-report-2025/`.

## Status: in progress, committed copy is placeholders only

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
| `sections/02-impact-timeline.html` | Making an Impact timeline, optional photo per event |
| `sections/03-financials.html` | Revenue and expense bars, each row labeled in text |
| `sections/04-awards.html` | Awards grid with static final numbers |
| `sections/05-chapter-opener.html` | Chapter opener: photo with the cover's chevron, pillar color, carries the chapter's jump-link id (template) |
| `sections/06-lead-story.html` | Lead story with stat callouts in the margin beside their paragraphs (template) |
| `sections/07-when-then.html` | Education's "When, Then" tap-to-reveal cards |
| `sections/08-also-this-year.html` | Quieter list of the chapter's smaller stories (template) |
| `sections/09-beats.html` | News: pick a beat, see that reporter's photo and quote (tabs; all panels show without JS) |
| `sections/10-film-feature.html` | Arts & Culture: trailer embed and a sideways photo strip with previous/next buttons |
| `sections/11-read-more.html` | Read more links, last block of each pillar in either layout (template) |
| `demo/` | Full-page demo, never pasted. See below. |

## Demo: preview the whole page before building it in WordPress

`demo/index.html` assembles the complete page:

- **CMS blocks use the theme's real markup and stylesheets**, loaded from vpm.org, plus the theme's
  inline font and color variables (copied from the live `<head>`, 2026-12-03). Section headers, rich
  text, card grids and stats blocks look as they will on the site. `demo-fallback.css` loads first
  and only shows if vpm.org's CSS can't load.
- **Code Blocks are the real `sections/` files**, filled from the content file by cloning their own
  placeholder rows. What you see is the markup you will paste.
- **Content and page order come from one JSON file.** `content.local.json` if it exists, otherwise
  `content.example.json`. The badge in the corner says which one loaded (red means placeholders).
  Rearrange sections or switch a block's type there. A section can offer **variants**: Education, News and Arts & Culture have
  `chapter` (default) and `current`, switched with `?v=` or the links in the badge.
- **Real copy stays local.** `content.local.json` and `local-images/` are gitignored, because this
  repo is public.
- **Photos load only from `local-images/`.** Every `image` in the content file is a path like
  `"local-images/education-opener.jpg"`. Until that file exists, the slot shows a striped
  placeholder naming the file to add; drop the file in and reload. The browser console logs a 404 for each photo not added yet; that's
  the check, not a bug. Remote URLs and empty values
  always show the placeholder, so no stand-in or unapproved photo can slip into a review.

Run it from the repo root with a local server (fetch doesn't work from `file://`):

```bash
python3 -m http.server 8777 --bind 127.0.0.1
```

then open http://127.0.0.1:8777/pages/impact-report-2026/demo/. To share it for sign-off, publish the
`demo/` folder **with** `content.local.json` through `/netlify-share` and take it down afterward:
anyone with that link can read the unreleased report.

## Behavior

- **Nav pinning:** a Code Block is too short a parent for `position: sticky`, so the script pins
  the nav with `.is-pinned` and a spacer once it scrolls past the top (the voter-guide-2026 fix).
  It sets `scroll-padding-top` on `<html>` to the nav height + 16px so jump targets land below it.
- **Dead links:** any nav link whose section-header id isn't on the page is hidden.
- **Current section:** the link for the section at the top gets `aria-current="true"`. At the very
  bottom of the page, the last section in view wins. It also re-checks after a nav click or hash
  change, because some browsers skip scroll events on an instant anchor jump.
- **When/Then cards:** each card is a `<button>` with `aria-expanded` / `aria-controls`; the script
  hides each "then" and the button reveals it. Markup ships expanded, so without JS all are visible.
  The reveal animation is off under `prefers-reduced-motion`.
- **Reporters by beat:** the script builds a `tablist` from the panels (beat + name), with
  `aria-selected`, roving `tabindex`, and arrow / Home / End keys. Without JS the tabs stay hidden
  and every reporter shows, stacked. On phones the tabs are a horizontal scrolling row.
- **Film photo strip:** scrolls sideways by touch, trackpad or arrow keys (the strip is focusable).
  Previous/next buttons appear only with JS and when there's more to see, move one photo per click,
  and disable at each end. Three photos per view on desktop; on phones one, with the next peeking in.
  A missing trailer URL shows a placeholder in the demo; on the page, delete the video block.
- **PJAX-safe:** the script is an IIFE and marks the nav `data-imp26-ready`, so `pjax.js`
  re-running it doesn't double-bind.

Fixed relative to 2025: one namespace, no dead scrollspy code, award counts readable by screen
readers (not `aria-hidden`), no duplicate awards heading, no leaked scroll listener per visit.

Verified 2026-12-03 in the demo (theme CSS loaded) at desktop and 375px: no console errors, no horizontal
overflow, jump links land below the pinned nav, current-section highlighting correct including
the bottom of the page. **Not checked on vpm.org staging yet**, and not through `/vpm-ship`.

Uses widget: <!-- none yet; impact-testimonial is a candidate for the donor quotes -->

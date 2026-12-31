# TV Schedule

Backup schedule for https://www.vpm.org/vpm-tv-schedule/. The page normally runs the Myers ProWeb
iframe (below). `index.html` is a PBS TV Schedules (JAWS) widget, styled for VPM, to use when Myers is
down.

**To switch to the backup:** paste all of `~/Projects/vpm/tv-schedule-private/paste-ready.html` into the
page's Code Block HTML field, update, then Clear Caches.

That file is `index.html` with the real PBS key in place of `YOUR_PBS_KEY`. It lives outside this public
repo so the key isn't committed. After changing `index.html`, make the same change there. To preview,
serve the paste-ready file from a local web server; `index.html` won't load listings without the key.

It was first used on 2026-12-29, when Myers' server was returning 504s (Myers blamed AI scrapers).

## Why the backup is built this way

- **Own frame:** vpm.org swaps pages without a full reload (theme `pjax.js`). PBS's `gc.js` waits for
  `DOMContentLoaded`, so PBS's stock embed is blank when someone arrives from the menu. It also
  replaces the site's jQuery with 1.8.2.
- **Not `srcdoc`:** the frame is filled with `document.write` so it keeps the page's address. With
  `srcdoc`, PBS's old jQuery builds broken `about://` request URLs.
- **Phone view (frame under 600px, where PBS switches to its list):** channel tabs drive PBS's own channel
  dropdown, and the current show gets an "On now" label worked out from Eastern time. If PBS renames its
  dropdown, the tabs don't appear and PBS's dropdown shows instead.
- **Grid alignment:** PBS can scroll to "now" before the grid has its final width, which cuts off the first
  column. A small script lines it up until the visitor clicks, types or scrolls.
- **Details panel guard:** works around a PBS bug that emptied the panel if someone tapped a show just after
  scrolling the grid.
- **Font:** Public Sans loads from Google Fonts, because the frame can't use the site's fonts.
  Approved 2026-12-31.
- **Hidden with CSS:** the 51.x channel numbers and the provider picker. The API key is set to WVPT
  (Harrisonburg), so both are wrong for Richmond.

## Richmond (WCVE)

The station comes from the API key, so switching needs a WCVE key from PBS. As of 2026-12-29 PBS's
default WCVE lineup was missing Plus, Kids and World. Listings matched WVPT's on every channel compared.

## Status

Not live. Myers was confirmed back on the page on 2026-12-31. See `HANDOFF.md` for what was checked and
what's open.

## The Myers embed (primary)

To go back to Myers, paste this into the same field, update, then Clear Caches.

```html
<div><iframe style="border: 0" src="https://proweb.myersinfosys.com/wcve/day" width="100%" height="700" title="VPM TV schedule"></iframe></div>
```

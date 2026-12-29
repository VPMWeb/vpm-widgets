# TV Schedule

PBS TV Schedules (JAWS) widget for https://www.vpm.org/vpm-tv-schedule/. Paste all of `index.html`
into the page's Code Block HTML field, update, then Clear Caches.

It replaced the Myers ProWeb iframe on 2026-12-29, when Myers' server was returning 504s
(Myers blamed AI scrapers).

## Why it's built this way

- **Own frame:** vpm.org swaps pages without a full reload (theme `pjax.js`). PBS's `gc.js` waits for
  `DOMContentLoaded`, so PBS's stock embed is blank when someone arrives from the menu. It also
  replaces the site's jQuery with 1.8.2.
- **Not `srcdoc`:** the frame is filled with `document.write` so it keeps the page's address. With
  `srcdoc`, PBS's old jQuery builds broken `about://` request URLs.
- **Hidden with CSS:** the 51.x channel numbers and the provider picker. The API key is set to WVPT
  (Harrisonburg), so both are wrong for Richmond.

## Richmond (WCVE)

The station comes from the API key, so switching needs a WCVE key from PBS. As of 2026-12-29 PBS's
default WCVE lineup was missing Plus, Kids and World. Listings matched WVPT's on every channel compared.

## Status

Tested on a local copy of the page: direct load, menu arrival, repeat visit, Back, phone width, WebKit.
Not tested: search, date picker, print. Not run through `/vpm-ship`. Not confirmed on the live page.

## Going back to Myers

```html
<div><iframe style="border: 0" src="https://proweb.myersinfosys.com/wcve/day" width="100%" height="700"></iframe></div>
```

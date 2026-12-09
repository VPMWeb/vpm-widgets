# Shows finder

A "Find a show" box for the vpm.org Shows page: a search field plus a collapsible A–Z list of
every show on the page. Each entry jumps to that show's card.

**Live URL:** https://www.vpm.org/shows/ (page 486847, a draft as of 2026-12-09)

## How it stays current

Nothing in this block lists shows. On page load the script reads the show cards the page's Promo
List sections render (`.page-promo-card .page-promo-title a`), gives each card an anchor id from
its show URL (`/shows/rvas-got-issues/` → `#rvas-got-issues`), and builds the list. Add a show to
any Promo List in the Section Builder and it appears in the box, with no edit here.

- A show is listed once even if it's in two Promo Lists. The link goes to its first card.
- Sorting ignores a leading "The" ("The Virginia Press Room" sorts under V).
- Search ignores case, accents and curly vs. straight apostrophes ("rva's" finds "RVA’s Got Issues").
- If no show cards are found, or JS is off, the box stays hidden.
- Deep links work: `vpm.org/shows/#rvas-got-issues`.
- Cards with an external URL get an id built from the title instead.

## Paste

Shape: single-file. Paste `index.html` whole into **one Code Block** section in the Section
Builder, placed **above the first Promo List** (after the Ad Space section). Leave Full width off.
`preview.html` is for the gallery only; don't paste it.

## Uses widget

None. This page has no widget dependencies.

## Notes

- Safe under the theme's `pjax.js`, which re-runs inline Code Block scripts on in-site visits:
  IIFE, no globals, no window or document listeners.
- Tested 2026-12-09 by injecting the block into the page preview: 40 shows indexed, search,
  Enter-to-jump, A–Z list, no-match message and 375px width all checked. Not yet pasted into the
  CMS.

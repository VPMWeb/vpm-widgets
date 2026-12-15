# most-popular-today

Sidebar widget showing the top 5 popular vpm.org stories. On a page with a category (posts and
section landing pages), it lists that category's most-read stories from GA4, headed "Most
Popular in <category>". Elsewhere (homepage) it's the site-wide live list from Chartbeat. Used in two places:

- **Post-page sidebar**: a WordPress Custom HTML widget (wp-admin → Widgets → sidebar widget
  area), same mechanism as the newsletter and ads widgets.
- **Homepage hero sidebar**: pasted into the hero's Shared Module slot (a code block).

It's not an ACF block, since the content is the same site-wide list everywhere.

**Namespace:** `vpm-mpt-`

**Status:** built and `/ship-widget`-passed. Data source is a `GET /api/most-popular` route on
the `chartbeat-weekly` Cloudflare Worker, calling Chartbeat's `toppages` API server-side
(CORS-locked to `https://www.vpm.org`) so the API key never reaches the browser. Response shape:
`{ "stories": [{ "title": "...", "url": "..." }, ...], "source": "...", "category": "..." }`.
Client-side cache is 5 minutes via `sessionStorage`, one entry per category.

**Category lists (v2, 2026-12-15).** The widget reads `category` from the theme's JSON data layer
(`<script id="bsm-data-layer">`) and calls `/api/most-popular?category=<name>`. The Worker runs a
GA4 report (property 253345087, `customEvent:category`, page views over yesterday + today) for
categories on its `MP_CATEGORIES` allowlist, and tops up short lists from Chartbeat. If GA4 fails
the whole list is Chartbeat's, and the heading falls back to "Most Popular Today". `source` is
`ga4`, `ga4+chartbeat` or `chartbeat`. The current story is filtered out of its own list.
Adding a category means adding its exact GA4 name to `MP_CATEGORIES` in the Worker's
`wrangler.jsonc`.

Shows the top 5 stories, ranked, with the #1 story given extra visual weight (a divider under it
and a bolder title) so the list reads as an actual ranking rather than a plain bulleted list.

## Homepage hero presets

The wpp-base theme adds `.hero-theme-election`, `.hero-theme-breaking` or `.hero-theme-pledge`
to `.hero-section` (no class = standard white). The widget's colors are `--mpt-*` roles, and each
preset only reassigns them. Inside a themed hero it also clears the theme's white
`section.page-code-block` wrapper (one `:has(.vpm-mpt)` rule), and in breaking and pledge it drops
its own top rule because the hero grid already draws one.

**Theme-owned color exception.** The hero-preset colors belong to wpp-base
(`assets/css/homepage-extras.css`), not `tokens.css`, so the widget mirrors them on purpose:
pledge gold `#f2a900`, pledge hover `#7a5200`, and the theme's `--red` (fallback `#c8102e`, which
differs from `--vpm-red`). Don't move them into `tokens.css` or "correct" them to token values.
If the theme changes a preset, update the matching block at the end of the widget's `<style>`.
`/vpm-ship` treats these three values as an accepted exception to the no-hard-coded-hex rule.

See `BRIEF.md` for original requirements and `HANDOFF.md` for build history and open items.
Not yet pasted into wp-admin → Widgets sidebar area. Staging's homepage hero runs an older paste
(8 items, no hero-preset support); re-paste from `index.html`.

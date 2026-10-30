# Track Change Show Page — Brief
*Written: 2026-10-30*

## Problem / Why
The standalone Track Change WordPress site (trackchange.vpm.org) is coming down. Its content needs a permanent home on vpm.org's show page, and the old address needs to redirect there so existing links and search results keep working.

## User moment
A listener hears about *Track Change* from NPR or a friend and lands on the show page. They want to hear the first episode and find the show in their podcast app within a minute. Second audience: people arriving from old trackchange.vpm.org links, who should land on the matching section, not a generic page.

## What done looks like
- The show page is live at `vpm.org/show/trakt-change` and renders the archive's content: hero and show description, episode list (intro plus episodes 01 to 05), team and host bios, streaming links (Apple, Spotify, Amazon, Castbox), Support the Show link.
- Every old trackchange.vpm.org URL redirects to its closest new location.
- Checked in a real browser at mobile and desktop widths, inside the CMS harness.
- Looks like the archive (navy hero, red accents, Montserrat/Oxygen type, same section order), not a VPM-branded redesign.
- Proof of concept first: a working preview (GitHub Pages / share link, plus the draft show post) that Mark can review before any cutover. Nothing goes live or redirects until he approves it.
- The archive copy stays in `~/Projects/vpm/trackchange-archive/` as a backup (not deployed).

## Out of scope (v1)
- New content or a redesign: the archive's look and content carry over as they are.
- Separate pages per episode: one landing page only.
- New podcast-sync or episode-import work.
- Comments, search or forms (the old site has none that work).
- The outside "REAL LIFE" link, unless it's confirmed to stay.

## Deploy target & constraints
Live URL: `vpm.org/show/trakt-change` (decided 2026-10-30; the show's title is "Track Change", the slug is intentionally spelled "trakt"). Mark adds a separate redirect from `traktchange` to it. The page is a post in vpm.org's custom post type `shows`. A draft already exists with only a title; nothing else is filled in. Paste shape: the `shows` post type uses the same ACF page builder and sections fields as other pages, so this is a `sections/` build (several blocks pasted in order, with `PASTE-ORDER.md`), like `voter-guide-2026`. The WordPress MCP page tools don't reach custom post types, so check fields in wp-admin or REST. Self-contained, namespaced CSS, no external dependencies. Redirects handled on the `trackchange.vpm.org` hostname at Cloudflare at cutover.

## Deadline / trigger
No fixed date. Cutover happens when Mark approves the proof of concept.

## Open questions
- **Old-site redirects:** trackchange.vpm.org URLs should land on `/show/trakt-change`, with anchors for episodes and team. Confirm the target for each old URL once the page shape is set.
- **Palette and fonts:** the archive's colors aren't in `tokens.css`, and Montserrat/Oxygen would be external fonts. Ask first: page-scoped custom properties for the show palette (no raw hex in rules), and self-hosting or system fallbacks for fonts. Needs Mark's approval either way.
- **Section split:** which sections map to which page-builder blocks (hero, listen, about/host, streaming links, footer), and does the show template already render a title or footer?
- **REAL LIFE link:** keep or drop?

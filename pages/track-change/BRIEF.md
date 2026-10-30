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
- Built with VPM brand tokens; the show's own artwork carries its identity.
- The archive copy stays in `~/Projects/vpm/trackchange-archive/` as a backup (not deployed).

## Out of scope (v1)
- New content or redesign beyond what the archive holds.
- New podcast-sync or episode-import work.
- Comments, search or forms (the old site has none that work).
- The outside "REAL LIFE" link, unless it's confirmed to stay.

## Deploy target & constraints
Live URL: `vpm.org/show/trakt-change` (decided 2026-10-30; the show's title is "Track Change", the slug is intentionally spelled "trakt"). Mark adds a separate redirect from `traktchange` to it. The page is a post in vpm.org's custom post type `shows`. A draft already exists with only a title; nothing else is filled in. Paste shape not yet decided: one Code Block, or ACF split-file fields, depending on which fields the `shows` post type exposes. The WordPress MCP page tools don't reach custom post types, so check fields in wp-admin or REST. Self-contained, namespaced CSS, no external dependencies. Redirects handled on the `trackchange.vpm.org` hostname at Cloudflare at cutover.

## Open questions
- **Old-site redirects:** trackchange.vpm.org URLs should land on `/show/trakt-change`, with anchors for episodes and team. Confirm the target for each old URL once the page shape is set.
- **Shape:** one landing page with sections and jump links, or separate pages per episode? Episode pages may come from `vpm_episode` posts instead of hand-built pages.
- **Design:** VPM tokens with the show's accent colors (assumed), or a close copy of the archive's look?
- **Paste shape:** which ACF fields does the `shows` post type have, and do other shows already use them (copy their pattern)? Do shows share a template that already renders a title, artwork and episode list, so this page only adds what it lacks?
- **Cutover date:** when does the old site go down?
- **REAL LIFE link:** keep or drop?

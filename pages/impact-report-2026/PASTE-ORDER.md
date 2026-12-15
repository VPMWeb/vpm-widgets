# 2026 Impact Report — paste order

Assembled in the WordPress page builder from CMS blocks and four Code Block files. Block 1
carries the whole stylesheet and the page script, so it goes first and every other Code Block
depends on it. Each file opens and closes its own `.vpm-imp26` wrapper.

**CMS section header** = the theme's section header block (`.page-section-header`). Set its
**id** in the editor to the value shown. Those ids are the jump-link targets; the nav hides any
link whose id isn't on the page.

| # | Block | Source | Section header id |
|---|---|---|---|
| 1 | Code Block, **Full width ON**: hero + jump links. **Carries the stylesheet and script.** | `sections/01-hero-nav.html` | — |
| 2 | CMS section header "Letters from Our Leadership" | editor | `leadership` |
| 3 | Leadership letters (CMS text/image blocks) | editor | — |
| 4 | CMS section header "Making an Impact in Our Communities" | editor | `making-impact` |
| 5 | Code Block: event timeline | `sections/02-impact-timeline.html` | — |
| 5a | **Ad row: 970×90 leaderboard**, full width | builder ad row | — |
| 6 | **Chapter version (in review):** Code Block, **Full width ON**: chapter opener, `--news`, `id="news"` | `sections/05-chapter-opener.html` | (on the block) |
| 7 | **2-column builder row**: wide column = Code Block lead story, `--news`; narrow column = **300×600 ad** | `sections/06-lead-story.html` | — |
| 7a | Code Block: reporters by beat | `sections/09-beats.html` | — |
| 7b | Code Block: Also this year, `--news` | `sections/08-also-this-year.html` | — |
| 7c | Code Block: Read more links, `--news` | `sections/11-read-more.html` | — |
| 8 | *Current version instead of 6–7b:* CMS section header (`news`), intro (Rich Text), reporter cards (Card Grid), Voter Guide (Rich Text), Stats block | editor | `news` |
| 9 | **Chapter version (in review):** Code Block, **Full width ON**: chapter opener, `--arts`, `id="arts-culture"` | `sections/05-chapter-opener.html` | (on the block) |
| 10 | Code Block: lead story, `--arts`, with `vpm-imp26-story--centered` added (no ad beside it) | `sections/06-lead-story.html` | — |
| 10a | Code Block: film feature (trailer + photo strip) | `sections/10-film-feature.html` | — |
| 10b | Code Block: Also this year, `--arts` | `sections/08-also-this-year.html` | — |
| 10c | Code Block: Read more links, `--arts` | `sections/11-read-more.html` | — |
| 11 | *Current version instead of 9–10b:* CMS section header (`arts-culture`), story blocks (CMS), Stats block | editor | `arts-culture` |
| 12 | **Chapter version (in review):** Code Block, **Full width ON**: chapter opener, `--education`. Replaces the section header and carries `id="education"` | `sections/05-chapter-opener.html` | (on the block) |
| 13 | **2-column builder row**: wide column = Code Block lead story; narrow column = **300×600 ad** | `sections/06-lead-story.html` | — |
| 13a | Code Block: When/Then cards | `sections/07-when-then.html` | — |
| 13b | Code Block: Also this year | `sections/08-also-this-year.html` | — |
| 13b2 | Code Block: Read more links (Education is the template's default pillar) | `sections/11-read-more.html` | — |
| 13c | **Ad row: 970×90 leaderboard**, full width | builder ad row | — |
| 14 | *Current version instead of 12–13b:* CMS section header (`education`), story blocks (CMS), Stats block | editor | `education` |
| 15 | CMS section header "Supporting VPM Content" | editor | `supporting-content` |
| 16 | Donor quotes (Rich Text, as the 2025 page did, or a copy of the `impact-testimonial` widget) | editor | — |
| 17 | CMS section header "Thank You" | editor | `thank-you` |
| 18 | Capital campaign + planned giving (**Card Grid**, 2 columns) | editor | — |
| 19 | CMS section header "Financial Report" | editor | `financials` |
| 20 | Code Block: revenue and expense bars | `sections/03-financials.html` | — |
| 21 | CMS section header "Awards Received During 2026" | editor | `awards` |
| 22 | Code Block: awards grid | `sections/04-awards.html` | — |
| 23 | Channels and coverage map, flip-through PDF embed, mission, Stories of Impact (CMS, as on the 2025 page) | editor | — |

**Read more links (block 11) end every pillar in both versions.** In the current version it goes after that pillar's last CMS block (News and Arts: after the Stats block; Education: before the 970×90 ad row). Retarget it like the other templates: `--education` → `--news`/`--arts` and `-education-` → `-news-`/`-arts-`. Each link names its story; the small label says Article or Page.

By the Numbers uses the theme's native **Stats** block (`page-stats … bg-navy`), the same one the 2025 page used, so editors change figures without touching code. Up to 4 per row.

Content that changes from year to year (stories, quotes, stats wording) stays in CMS blocks
where the editor can update it without touching code.

The full-page `demo/` lays out every CMS block with the theme's real markup and stylesheets, so it is the reference for what each CMS block should look like.

**Chapter pattern (all three pillars mocked up, 2026-12-03).** Blocks 5–8 make a chapter: opener (photo + pillar color + the cover's chevron), one lead story with stat callouts beside the paragraphs they support, an optional signature interaction (When/Then for Education, reporters by beat for News, trailer and photo strip for Arts & Culture), and a quieter "Also this year" list. Opener, lead story and Also are templates: change the pillar modifier (`--news`, `--arts`, `--education`), the `-education-` ids, and the opener's `id`.

A lead story with no ad beside it gets `vpm-imp26-story--centered` on its `<article>`, so it doesn't sit left with empty space to its right.

Tradeoff: chapter text lives in Code Blocks, so editors need the HTML to change it. Stats blocks and Rich Text in the current version are editable in the CMS.

## Ads

Two horizontal and two vertical slots, matching how voter-guide-2026 places ads: an ad is its own
builder row, or the narrow column of a 2-column row, because a Code Block can't hold the ad
shortcode.

| Slot | Where | Size |
|---|---|---|
| Leaderboard 1 | Own row after the Making an Impact timeline (5a) | 970×90 |
| Leaderboard 2 | Own row after the Education chapter (13c) | 970×90 |
| Vertical 1 | Narrow column beside the News lead story (7) | 300×600 |
| Vertical 2 | Narrow column beside the Education lead story (13) | 300×600 |

The demo draws these as dashed boxes. Its phone sizes (320×50 for the leaderboards, 300×250 for
the verticals, stacked under the story) are assumptions, not measured: confirm what the ad server
actually serves at phone widths on staging.

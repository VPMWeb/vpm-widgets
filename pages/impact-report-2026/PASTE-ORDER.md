# 2026 Impact Report — paste order

Assembled in the WordPress page builder from CMS blocks and five Code Block files. Block 1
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
| 6 | CMS section header "News" | editor | `news` |
| 7 | News story cards, reporter quotes, Voter Guide (CMS blocks) | editor | — |
| 8 | Code Block: By the Numbers, `--news` | `sections/03-by-the-numbers.html` | — |
| 9 | CMS section header "Arts & Culture" | editor | `arts-culture` |
| 10 | Arts & Culture story blocks (CMS) | editor | — |
| 11 | Code Block: By the Numbers, `--arts` | `sections/03-by-the-numbers.html` | — |
| 12 | CMS section header "Education" | editor | `education` |
| 13 | Education story blocks (CMS) | editor | — |
| 14 | Code Block: By the Numbers, `--education` | `sections/03-by-the-numbers.html` | — |
| 15 | CMS section header "Supporting VPM Content" | editor | `supporting-content` |
| 16 | Donor quotes (CMS, or a copy of the `impact-testimonial` widget) | editor | — |
| 17 | CMS section header "Thank You" | editor | `thank-you` |
| 18 | Capital campaign + planned giving (CMS) | editor | — |
| 19 | CMS section header "Financial Report" | editor | `financials` |
| 20 | Code Block: revenue and expense bars | `sections/04-financials.html` | — |
| 21 | CMS section header "Awards Received During 2026" | editor | `awards` |
| 22 | Code Block: awards grid | `sections/05-awards.html` | — |
| 23 | Channels and coverage map, flip-through PDF embed, mission, Stories of Impact (CMS, as on the 2025 page) | editor | — |

`03-by-the-numbers.html` is a template used three times. In each copy, change the modifier
class and the heading id (`vpm-imp26-stats-news-title` → `-arts-` / `-education-`) so the
ids stay unique.

Content that changes from year to year (stories, quotes, stats wording) stays in CMS blocks
where the editor can update it without touching code.

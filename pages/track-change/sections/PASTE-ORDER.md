# Track Change: page builder sections

Paste the six files into the `shows` post's page builder and sections fields, in this order. Each is
self-contained (its own `<style>`, palette set on its own root class), so any one can be moved or removed.

| # | File | Contents | Anchors it provides |
|---|---|---|---|
| 1 | `01-hero.html` | Tagline, Subscribe Now (NPR), show artwork | none |
| 2 | `02-listen.html` | "Start Listening", Spotify intro episode player, All Episodes button | none (links to `#tc-episodes`) |
| 3 | `03-episodes.html` | Vol. 1 episode cards, Listen Now links | `#tc-episodes` |
| 4 | `04-about.html` | Show description, host bio, Team Bios button | none (links to `#tc-team`) |
| 5 | `05-team.html` | Team bios, acknowledgements | `#tc-team` |
| 6 | `06-listen-on.html` | Amazon, Apple, Castbox and Spotify badges, credits, Support the Show, REAL LIFE | none |

The jump links need sections 3 and 5 pasted on the same page, in any order.

## Before ship

- Image paths are `assets/...` for the local preview. Upload `assets/` to the vpm.org media library and
  swap each `src` for its absolute URL (`01`, `03`, `04`, `05`, `06` use images).
- The show template may already render a title or footer; drop any section it duplicates.

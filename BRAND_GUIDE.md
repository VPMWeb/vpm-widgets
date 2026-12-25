# VPM Brand Guide

Reference for building VPM digital widgets and components. Use this when prompting Claude or starting a new widget.

Live visual version: [`brand-guide.html`](brand-guide.html)

---

## Colors

### Primary Brand Colors

| Name | CSS Variable | Hex | PMS | CMYK |
|---|---|---|---|---|
| Dark Blue | `--vpm-dark-blue` | `#003865` | PMS 2955 C | 100 60 10 53 |
| Light Blue | `--vpm-light-blue` | `#6CACE4` | PMS 284 C | 59 17 0 0 |
| Yellow | `--vpm-yellow` | `#E0E721` | PMS 388 C | 15 0 80 0 |
| Red | `--vpm-red` | `#EE2737` | PMS 1788 C | 0 88 82 0 |
| Black | `--vpm-black` | `#101820` | PMS Black 6 C | 75 68 67 90 |
| Grey | `--vpm-grey` | `#B2B4B2` | PMS 421 C | 13 8 11 26 |
| White | `--vpm-white` | `#FFFFFF` | — | — |

### Extended Blue Scale

| Name | CSS Variable | Hex |
|---|---|---|
| Blue 900 | `--vpm-blue-900` | `#002244` |
| Blue 800 | `--vpm-blue-800` | `#002E54` |
| Blue 050 | `--vpm-blue-050` | `#EEF4FB` |
| Blue 100 | `--vpm-blue-100` | `#D6E8F6` |

### Gray Scale (UI)

| Name | CSS Variable | Hex |
|---|---|---|
| Gray 600 | `--vpm-gray-600` | `#5A6470` |
| Gray 500 | `--vpm-gray-500` | `#7B8591` |
| Gray 300 | `--vpm-gray-300` | `#D1D3D4` |
| Gray 200 | `--vpm-gray-200` | `#E5E7E9` |
| Gray 100 | `--vpm-gray-100` | `#F2F3F4` |
| Gray 050 | `--vpm-gray-050` | `#F8F9FA` |

---

## Typography

### Typefaces

| Role | Family | CSS Variable | Notes |
|---|---|---|---|
| Brand / Display | GT America → **IBM Plex Sans Condensed** (web) | `--font-display` | `'IBM Plex Sans Condensed', 'Oswald', 'GT America Condensed', 'Arial Narrow', sans-serif` |
| UI / Body | Public Sans | `--font-sans` | `'Public Sans', 'GT America', 'Helvetica Neue', Arial, sans-serif` |
| Print Fallbacks | Arial, Helvetica, Calibri, Times New Roman | — | Office/print environments only |

**Display weight caps at 700.** IBM Plex Sans Condensed ships no 800; asking for
it gets a synthesized face. Anything previously set at 800 should be 700.

The display face changed from Oswald on **2026-08-07** — IBM Plex Sans Condensed
is closer to GT America in weight and has a real condensed cut. Oswald stays
second in the stack so pages render correctly until the host theme loads IBM
Plex. Copies of `--font-display` already pasted into widget and page files are
**stale** until re-synced; see `tokens.css` for the canonical value.

### Type Scale

| Token | Value | Usage |
|---|---|---|
| `--fs-display-xl` / `--fs-display-lg` | `clamp(40px, 5.5vw, 72px)` / `clamp(32px, 4vw, 56px)` | Display moments (`.vpm-display-xl`, `.vpm-display-lg`): display face 700, uppercase |
| `--fs-h1` | `clamp(28px, 3.2vw, 44px)` | Page headlines: Public Sans 800, sentence case |
| `--fs-body` | `16px` | Body copy (Public Sans 400) |
| `--fs-body-sm` | `14px` | Supporting text, card descriptions |
| `--fs-eyebrow` | `13px` | Eyebrow labels (Public Sans 700, uppercase, tracked) |
| `--fs-button` | `14px` | Button and other clickable labels (Fitts's Law, legibility) |
| `--fs-min` | `12px` | Floor for any text. Nothing smaller |
| `--fs-caption` | `12px` | Captions, metadata, fine print |
| `--tracking-eyebrow` | `0.12em` | Letter-spacing for eyebrow labels |

### Type Hierarchy

| Level | Font | Size | Weight | Treatment |
|---|---|---|---|---|
| Display | IBM Plex Sans Condensed | `--fs-display-*` | 700 | Uppercase (`.vpm-display-xl`, `.vpm-display-lg`) |
| H1 | Public Sans | `--fs-h1` | 800 | Sentence case, `letter-spacing: -0.01em` |
| Section Title | IBM Plex Sans Condensed | 20px | 700 | Uppercase, `letter-spacing: 0.06em` |
| Card Title | IBM Plex Sans Condensed | 17px | 700 | Uppercase, `letter-spacing: 0.04em` |
| Body | Public Sans | 16px | 400 | `line-height: 1.65` (`--lh-loose`) for paragraphs |
| Small / Desc | Public Sans | 14px | 400 | `color: --vpm-gray-600` |
| Eyebrow | Public Sans | 13px | 700 | Uppercase, `letter-spacing: 0.12em`. Dark blue by default; yellow only on dark (`.vpm-eyebrow--on-dark`): yellow is 1.34:1 on white |
| Caption | Public Sans | 12px | 400 | `color: --fg-muted` (gray 600) |
| Button Label | Public Sans | 14px (`--fs-button`) | 700 | Uppercase, `letter-spacing: 0.08em`; hit area at least `--target-min` |

---

## Voice & Tagline

**Primary tagline:** `EDUCATE. ENTERTAIN. INSPIRE.`

- Always three words, each ending with a period. Never truncate.
- All caps when set in display type.
- Eyebrow labels: "VPM News" — uppercase, `letter-spacing: 0.12em`; dark blue on light backgrounds, yellow on dark.
- Brand voice: direct, local, public service. Avoid corporate jargon.
- CTAs: strong imperatives — *Keep Me Informed*, *Watch Live*, *Read More*.

---

## Accent Bar

A 4px horizontal stripe placed at the very top of pages and components. Light Blue → Yellow → Red at 30% / 40% / 30% (the `--accent-bar` gradient).

```css
.accent-bar {
  height: var(--accent-bar-height);
  background: var(--accent-bar);
}

--accent-bar-height: 4px;
--accent-bar: linear-gradient(90deg,
  var(--vpm-light-blue) 0%,   var(--vpm-light-blue) 30%,
  var(--vpm-yellow)     30%,  var(--vpm-yellow)     70%,
  var(--vpm-red)        70%,  var(--vpm-red)        100%);
```

Never scale to taller heights — it reads as decoration, not a banner.

---

## Texture, Pattern & Overlays

| Pattern | Description | Usage |
|---|---|---|
| Diagonal Lines | 45° white stripe texture at 20–30% opacity over brand colors | Background texture; subtle energy |
| Color Block Grid | Hard-edged quadrant splits using brand colors | Bold graphic moments |
| Speech Bubble Logo Mark | Irregular speech bubble containing VPM wordmark | On dark backgrounds only |
| Dark Overlay | Semi-transparent dark blue (`70–90% opacity`) over photography | Ensures text legibility on photos |
| Yellow Background + Border Frame | Yellow panel with black border frame, slight tilt | High-energy callouts |
| Stacked Type | Repeated tagline at ascending opacity levels | Brand moment; not a UI pattern |

---

## Spacing Scale

| Token | Value |
|---|---|
| `--space-1` | 4px |
| `--space-2` | 8px |
| `--space-3` | 12px |
| `--space-4` | 16px |
| `--space-5` | 24px |
| `--space-6` | 32px |
| `--space-7` | 48px |
| `--space-8` | 64px |

### Grouping and targets (Laws of UX)

Name the intent, not a raw step. Related items sit closer than unrelated ones: the gap between
groups is at least 2× the gap inside a group (Law of Proximity).

| Token | Value | Usage |
|---|---|---|
| `--space-inside` | 8px | Inside a group: label↔field, title↔dek, list items |
| `--space-between` | 32px | Between groups: card↔card, group↔group |
| `--space-section` | 64px | Section↔section |
| `--target-min` | 44px | Minimum hit area for anything clickable, as `min-height`/`min-width` (Fitts's Law, WCAG 2.5.5) |
| `--target-gap` | 8px | Minimum gap between adjacent targets |
| `--measure` | 680px | Maximum line length for body copy, about 70 characters at 16px |

## Text, Borders and Actions

| Token | Value | Usage |
|---|---|---|
| `--fg-subtle` | gray 600 | Bylines, timestamps. Was gray 500 (3.75:1 on white, fails AA) |
| `--fg-alert` | red 700 | Alert text (6.45:1). Core red (4.22:1) is for fills and stripes, not small text |
| `--border-control` | gray 500 | Borders that identify a control (inputs, checkboxes): needs 3:1. `--border-default` is for dividers |
| `--action-primary-bg` / `-fg` / `-bg-hover` | dark blue / white / blue 900 | The one primary action per section (Hick's Law, Von Restorff) |
| `--action-primary-on-dark-bg` / `-fg` | yellow / black | Primary action on a dark band |
| `--action-secondary-bg` / `-fg` / `-border` | transparent / dark blue / dark blue | Every other action: visibly quieter, not a second loud color |
| `--action-disabled-bg` / `-fg` | gray 100 / gray 600 | Disabled, still readable (6.0:1) |

**One primary action per section.** Two `--action-primary` buttons in one section is a fail.

## Border Radius & Shadows

| Token | Value | Usage |
|---|---|---|
| `--radius-md` | `4px` | Cards, buttons, code blocks |
| `--shadow-sm` | `0 2px 6px rgba(16,24,32,0.08)` | Default card state |
| `--shadow-md` | `0 8px 24px rgba(16,24,32,0.10)` | Hover / elevated state |
| `--dur-fast` | `120ms` | Color, opacity transitions |
| `--dur-base` | `200ms` | Position, transform transitions |
| `--shadow-focus` | `0 0 0 2px white, 0 0 0 4px blue 500` | Focus ring. Works on white (5.72:1) and dark blue (white ring 11.98:1) |
| `--dur-feedback-max` | `400ms` | Any response to a click or tap starts by now (Doherty Threshold) |
| `--dur-loading-delay` | `400ms` | Show a spinner or skeleton only when work runs longer than this |

---

## Component Conventions

| Rule | Detail |
|---|---|
| **Namespace** | All classes/IDs prefixed with widget slug: `vpm-elec26-`, `vpm-mm-` |
| **Naming** | BEM within namespace: `vpm-widget__element--modifier` |
| **Encapsulation** | Shadow DOM for reusable web components; scoped namespacing for simple embeds |
| **JavaScript** | IIFE-wrapped; no `document.write()`; no globals; vanilla JS only |
| **Self-Contained** | Single file (or ACF split set) must work in any CMS with no external CSS framework |
| **Accessibility** | WCAG 2.1 AA — semantic HTML, keyboard nav, `aria-label` on icon controls, `:focus-visible` |
| **Color on dark** | Body text: white. Secondary: `rgba(255,255,255,0.6)`. Yellow for eyebrows/interactive accents only. |
| **Reduced Motion** | Always include `@media (prefers-reduced-motion: reduce)` disabling transitions and hover transforms |
| **File Format** | Self-contained: `index.html`. ACF: `html.html`, `css.css`, `js.js`, `preview.html`. Always add `README.md`. |

---

## CSS Token Template

Paste into the `<style>` block of any new widget:

```css
:root {
  --vpm-dark-blue:  #003865;
  --vpm-light-blue: #6CACE4;
  --vpm-yellow:     #E0E721;
  --vpm-red:        #EE2737;
  --vpm-black:      #101820;
  --vpm-grey:       #B2B4B2;
  --vpm-white:      #FFFFFF;

  --vpm-blue-900: #002244;
  --vpm-blue-800: #002E54;
  --vpm-blue-050: #EEF4FB;
  --vpm-blue-100: #D6E8F6;
  --vpm-blue-500: #1A6AA8;
  --vpm-red-700:  #B81E2A;

  --vpm-gray-050: #F8F9FA;
  --vpm-gray-100: #F2F3F4;
  --vpm-gray-200: #E5E7E9;
  --vpm-gray-300: #D1D3D4;
  --vpm-gray-500: #7B8591;
  --vpm-gray-600: #5A6470;

  --font-sans:    'Public Sans', 'GT America', 'Helvetica Neue', Arial, sans-serif;
  --font-display: 'IBM Plex Sans Condensed', 'Oswald', 'GT America Condensed', 'Arial Narrow', sans-serif;

  --fs-h1:      clamp(28px, 3.2vw, 44px);
  --fs-body:    16px;
  --fs-body-sm: 14px;
  --fs-caption: 12px;
  --fs-eyebrow: 13px;
  --tracking-eyebrow: 0.12em;

  --space-1: 4px;   --space-5: 24px;
  --space-2: 8px;   --space-6: 32px;
  --space-3: 12px;  --space-7: 48px;
  --space-4: 16px;  --space-8: 64px;

  --radius-md: 4px;
  --shadow-sm: 0 2px 6px rgba(16,24,32,0.08);
  --shadow-md: 0 8px 24px rgba(16,24,32,0.10);
  --dur-fast: 120ms;
  --dur-base: 200ms;
  --shadow-focus: 0 0 0 2px var(--vpm-white), 0 0 0 4px var(--vpm-blue-500);

  --accent-bar: linear-gradient(90deg,
    var(--vpm-light-blue) 0%,   var(--vpm-light-blue) 30%,
    var(--vpm-yellow)     30%,  var(--vpm-yellow)     70%,
    var(--vpm-red)        70%,  var(--vpm-red)        100%);
  --accent-bar-height: 4px;

  --border-default: var(--vpm-gray-200);
  --border-control: var(--vpm-gray-500);

  --fg-subtle: var(--vpm-gray-600);
  --fg-alert:  var(--vpm-red-700);

  --fs-button: 14px;
  --space-inside:  var(--space-2);
  --space-between: var(--space-6);
  --target-min: 44px;
  --target-gap: 8px;
  --measure:    680px;

  --action-primary-bg:       var(--vpm-dark-blue);
  --action-primary-bg-hover: var(--vpm-blue-900);
  --action-primary-fg:       var(--vpm-white);
  --action-secondary-fg:     var(--vpm-dark-blue);
  --action-secondary-border: var(--vpm-dark-blue);
}
```

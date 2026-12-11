---
name: "LIVED — Literary Field Journal"
description: "An authentic printed-book editorial journal meets a structured idea laboratory—built with Cormorant Garamond, Newsreader, PT Mono, and archival vellum paper."
---

## Overview

LIVED turns self-help and personal-development books into structured, personalised daily learning programmes (*"Don't just read it. Live it."*). It looks and reads like an independent literary journal and personal commonplace book—never a generic SaaS dashboard or AI chat wrapper.

The aesthetic combines **printed-book typography** (italic `Cormorant Garamond` headlines, `Newsreader` reading prose, `PT Mono` archival margin rails, vertical rotated section markers, and diagonal hairline rules) with a **deep forest-obsidian Idea Laboratory** (`#0B1410`) for analytical schemas and SOS moments.

## Colors

Vellum Cream (`#F9F7F1`), Deep Ink (`#181816`), and Soft White (`#FFFEFA`) anchor the daily journal. Analytical and SOS surfaces shift to Forest Obsidian (`#0B1410`) with Botanical Mint (`#9EE6C2`) and Muted Gold (`#C9A962`). Bookcloth accents mark the active book.

```yaml
colors:
  ink: "#181816"
  warm-paper: "#F9F7F1"
  soft-white: "#FFFEFA"
  warm-grey: "#8A867C"
  warm-grey-text: "#5E5C54"
  obsidian: "#0B1410"
  obsidian-surface: "#121E18"
  lab-mint: "#9EE6C2"
  forest-green: "#2E4A36"
  on-forest-green: "#FFFEFA"
  muted-sage: "#DCE5D7"
  on-muted-sage: "#181816"
  terracotta: "#B85D43"
  on-terracotta: "#060606"
  dusty-rose: "#EEDAD3"
  on-dusty-rose: "#181816"
  muted-gold: "#C9A962"
  on-muted-gold: "#181816"
  dark-olive: "#3D4528"
  on-dark-olive: "#FFFEFA"
  slate-blue: "#34495E"
  on-slate-blue: "#FFFEFA"
  pale-slate: "#DDE4EC"
  on-pale-slate: "#181816"
  light:
    primary: "#181816"
    on-primary: "#FFFEFA"
    surface: "#F9F7F1"
    on-surface: "#181816"
    surface-container-low: "#FFFEFA"
    on-surface-variant: "#5E5C54"
    outline: "#8A867C"
    outline-variant: "#DDD8CC"
    error: "#A62626"
    on-error: "#FFFFFF"
```

## Typography

A literary three-voice typographic system:
- **Cormorant Garamond** for expressive, high-contrast display headlines (often italic, 44–56px) and oversized day numbers.
- **Newsreader** for long-form reading and journal prose (18px / 1.55) so every screen reads like a printed page.
- **PT Mono** for archival metadata, timestamps, rotated margin rails (`01 | REFLECT · GROW`), and Idea Laboratory schema values.
- **PT Sans** for crisp, understated UI actions and navigation.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: -0.25px
  title-sm:
    fontFamily: "Newsreader"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Newsreader"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "PT Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "PT Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "PT Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.9px
  caption:
    fontFamily: "PT Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 17px
    letterSpacing: 0.3px
```

## Layout & Spacing

Mobile-first (390×844) with an authentic editorial **left margin rail** (`48px`) holding day numbers, vertical rules, and rotated mono labels (`REFLECT · GROW`). Generous negative space and crisp 1px archival hairlines replace stacked cards.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
  margin-col: 48px
```

## Elevation & Depth

Flat archival paper layering with 1px hairline rules (`#DDD8CC`) and subtle bookcloth highlights. Zero gradients, zero glassmorphism, zero drop shadows.

## Shapes

Sharp, stationery-inspired corners (`4px`–`6px`), circular ink stamps (`9999px`), and unboxed open layouts.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  full: 9999px
```

## Motion & Micro-interaction

Quiet, deliberate page turns and highlight draws.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Warm, literary, direct, and unhurried—like handwritten notes in the margin of a beloved book.

## Do's and Don'ts

- **Do** use `Cormorant Garamond` (often italic) for expressive editorial headlines and `Newsreader` for reading/journal prose.
- **Do** use `PT Mono` for dates, margin rails, timestamps, and Idea Laboratory schema metrics.
- **Don't** use generic sans-serif (`Inter`) or SaaS-style card stacks.
- **Don't** use gradients, glassmorphism, or heavy drop shadows.

## Components

- [button](components/button.html)
- [typography](components/typography.html)
- [list](components/list.html)
- [tabs](components/tabs.html)

## Book-Adaptive Theme System

Every active book shifts the surface polarity, accent tokens, and companion colorway while keeping typography (`Cormorant Garamond`, `Newsreader`, `PT Mono`) and editorial structure consistent:

| Book | Surface Polarity | Primary Accent | Highlight / Tag | Lumi Outfit (from the mascot sheet) |
| :--- | :--- | :--- | :--- | :--- |
| **Atomic Habits** | Vellum Cream (`#F9F7F1`) | Slate Blue (`#34495E`) | Pale Slate (`#DDE4EC`) | Blue outfit |
| **The Psychology of Money** | Forest Obsidian (`#0B1410`) / Obsidian Surface (`#121E18`) | Lab Mint (`#9EE6C2`) | Muted Gold (`#C9A962`) | Green outfit |
| **How to Break Up with Your Phone** | Vellum Cream (`#F9F7F1`) | Forest Green (`#2E4A36`) | Muted Sage (`#DCE5D7`) | Pink outfit |
| **The Subtle Art of Not Giving a F\*ck** | Vellum Cream (`#F9F7F1`) | Terracotta (`#B85D43`) | Dusty Rose (`#EEDAD3`) | Amber outfit |
| **User-Added Books** | Vellum Cream (`#F9F7F1`) | Dark Olive (`#3D4528`) | Muted Sage (`#DCE5D7`) | Blue outfit |

## Bullet Journal & Weekly Diary System

- **Dot-Grid Paper**: `16px × 16px` `#D5D1C5` dot pattern over `#F9F7F1` (`Journal.html`, `WeeklyDiary.html`).
- **Daily Bullet Spread (`S10`)**:
  - Top left: Floral wreath SVG framing the italic lowercase day title (`thursday` / `ENTRY 06`).
  - Top right: Boxed `"Today's stack"` checklist with circular ink checkboxes (`○` / `✓`).
  - Middle left: Highlighter-swipe section headers (`bg-muted-gold/45` and `bg-muted-sage/55`) separated by a botanical garland divider.
  - Middle right: Hexagonal sticky-note cue (`clip-path` hexagon in `bg-muted-gold/55`) + `"Week 1 spread"` link.
  - Bottom: Puzzle-tab cut-out reflection card (`border-2 border-ink`, `3px 3px 0 #181816`) with Lumi's avatar and margin note.
- **Weekly Diary Spread (`S11b`)**: 2×4 archival grid (`MON`–`SUN` + `BEHAVIOUR` summary cell). Completed days show status dots and 1-line summaries; upcoming days remain open with dashed writing lines that fill progressively.

## Lumi Mascot System (Original Book Fairy)

Lumi is a stylized 2D editorial fairy companion with translucent wings, expressive proportions, and book-matched outfits (see `design/stitch/lived_mascot_exploration/screen.jpeg` for the 4-pose reference sheet):
- **Placement**: `32px–48px` circular avatar (`rounded-full object-cover object-top border border-ink`) in `Today`, `LessonLearn`, `CoachNote`, `Journal`, `WeeklyDiary`, `MoneyToday`, and `SOS`. The `Me` page shows her as a `128px` profile photo, in the outfit of the book being read. A small badge shows her mood.
- **Welcome (`S01`)**: use Lumi (up to `96px`) in place of the ink drop shown in the Stitch export.
- **Originality**: Lumi is LIVED's own character. Never copy the characters, outfits or look of an existing brand.
- **Rule**: Never render Lumi as a generic blob or floating chat bubble; keep her grounded inside header badges, margin notes, or reflection cards.

## Screen Architecture & Navigation Map

- **Primary 4-Tab Bottom Navigation (`tabs-bottom-nav`)**: `Today` (`S06`) · `Books` (`S14`) · `Progress` (`S05` path + `S12` graphs) · `Me` (`S04` Reader Profile, reminders, settings).
- **Journal (`S10`)**: a sub-screen opened from `Progress`, not a tab. `Progress` stays the active tab while it is open.
- **Stitch exports**: the bottom bar in `design/stitch/*/code.html` shows the old tabs (`Journey`, `Journal`). Follow the tabs above.
- **Onboarding & Setup**: `S01 Welcome` → `S02 Book Selection` → `S03 Discovery Interview` → `S04 Reader Profile` → `S05 Learning Path`.
- **Daily Loop**: `S06 Today (Morning)` → `S07a Learn` → `S07b Reflect` → `S07c Do` → `S06b Today (Evening)` → `S08 Evening Report` → `S09 Coach's Note`.
- **Weekly & Deep Work**: `S12 Progress` → `S10 Journal` ↔ `S11b Weekly Diary Spread` → `S11 Weekly Review`; `S13 SOS (Psychology of Money)` & `S13b Money Today (Idea Lab)`.
- **Library**: `S14 Books Shelf` → `S15 Add Your Own Book`.

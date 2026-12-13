---
name: "VacayyMode — Editorial Tropical Luxury"
description: "Editorial Tropical Luxury meets Modern Travel Fintech for VacayyMode, a luxury Thailand B2C & B2B travel booking platform."
---

## Overview

VacayyMode is a luxury Thailand B2C and B2B travel booking platform designed around **Editorial Tropical Luxury meets Modern Travel Fintech**. The interface feels airy, sunlit, high-trust, and immersive—never generic or boxy. Fluid section transitions, subtle organic wave dividers, soft ambient ocean gradients, and tactile travel-inspired details (dotted flight-path arcs, airmail/passport stamp watermarks, and faint Thai botanical silhouettes) pair with crisp fintech clarity for fares, cancellation policies, and multi-currency pricing.

The primary audience spans discerning leisure travelers booking boutique resorts and curated Thailand holiday packages, alongside verified B2B travel agents managing client quotations, net rates, and manual bookings.

## Colors

The palette anchors on **Deep Ocean Teal** (`#004668`) and **Midnight Lagoon** (`#002E45`) for high-trust contrast sections, active filters, and the editorial footer, balanced against a **Crisp Off-White** (`#F8FAFC`) canvas and **Pure White** (`#FFFFFF`) elevated cards. **Sunset Coral** (`#FF5A36`, hover `#E64825`) is reserved exclusively for primary conversion actions (`Search`, `Book Now`, `See Availability`, `Book Package Online`, `Pay & Confirm Booking`, `Subscribe`) and signature italic serif emphasis words.

- **Semantic Status Colors:** Warm Amber (`#F59E0B`) for star ratings and rate-hold countdown pills; Emerald Green (`#10B981`) for `Free Cancellation`, `Breakfast Included`, `Confirmed`, and SSL trust badges; Crimson (`#DC2626`) and Rose (`#EF4444`) for `Non-Refundable`, `Excluded`, and `Cancelled` tags.
- **Typography & Borders:** Deep Slate (`#0F172A`) for headings and bold fares, Muted Slate (`#475569`) for descriptions and policy copy, Hairline Ice Border (`#E2E8F0`) on crisp cards.

```yaml
colors:
  canvas: "#F8FAFC"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  on-surface-variant: "#475569"
  deep-slate: "#0F172A"
  muted-slate: "#475569"
  ice-border: "#E2E8F0"
  deep-ocean-teal: "#004668"
  midnight-lagoon: "#002E45"
  sunset-coral: "#FF5A36"
  sunset-coral-hover: "#E64825"
  warm-amber: "#F59E0B"
  emerald-green: "#10B981"
  crimson: "#DC2626"
  rose: "#EF4444"
  primary: "#004668"
  on-primary: "#FFFFFF"
  secondary: "#002E45"
  on-secondary: "#FFFFFF"
  surface-tint: "#E6F2FF"
  on-surface-tint: "#00344E"
  coral-tint: "#FFEDE9"
  on-coral-tint: "#8C1900"
  amber-tint: "#FFEEDE"
  on-amber-tint: "#653E00"
  emerald-tint: "#BEFFDB"
  on-emerald-tint: "#003824"
  crimson-tint: "#FFEDEA"
  on-crimson-tint: "#690005"
  outline: "#E2E8F0"
```

## Typography

A three-role Google Fonts pairing balances editorial luxury with fintech precision:

- **Display Accent Serif (`Cormorant Garamond`):** Bold and expressive *Italic* (often in Sunset Coral `#FF5A36`) for signature emphasis words like *"Thailand."*, *"Your Own."*, *"Paradise."*, *"Calling."*, and *"Experience."*
- **Headings & Prices (`Poppins`):** SemiBold and Bold weights for crisp hotel titles, package headers, and numeric currency fares (`tabular-nums`).
- **Body & UI Controls (`Inter`):** Regular, Medium, and SemiBold weights for navigation, filters, forms, itineraries, and data tables.

```yaml
typography:
  display-xl:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Poppins"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.15px
  title-lg:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
```

## Layout & Spacing

The layout uses a **Desktop-first 12-column Fixed-Max-Width Grid** with a `1440px` max editorial container (`1280px` focused container for checkout and portal workflows), collapsing cleanly to 4 columns on tablet and 1 column on mobile with a sticky bottom booking bar on detail and checkout views. An 8px base spacing rhythm (with a 4px half-step for micro-alignments) keeps internal component padding distinct from generous section breathing room.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  section: 80px
```

## Elevation & Depth

Depth is conveyed through **Frosted Sea-Glass** (`rgba(255, 255, 255, 0.16)` with `backdrop-blur-xl` and `1px solid rgba(255, 255, 255, 0.28)`) on floating hero navbars and inactive folder tabs, paired with **Whisper-Soft Tinted Ambient Shadows** (`0 20px 50px -12px rgba(0, 70, 104, 0.12)`) on overlapping search docks and 3D-perspective center-elevated featured hotel cards. Standard content cards rest cleanly on `#FFFFFF` with a `1px` Hairline Ice Border (`#E2E8F0`).

## Shapes

Generous, organic radii reinforce the sunlit coastal luxury tone: `rounded-full` (`9999px`) for floating glass pill navbars, CTA pills, and currency chips; `rounded-xl` (`24px`–`32px`) for the overlapping search dock and editorial destination portrait cards; and asymmetrical top-rounded folder tabs (`rounded-t-2xl`) sitting flush atop the search bar.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are fluid and unhurried—interactive hover states respond within `150ms`, while 3D-perspective carousel cards and modal surfaces glide smoothly over `250ms`–`350ms` using deceleration curves. Only `transform`, `opacity`, and color properties animate, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is warm, editorial, and high-trust—combining evocative destination storytelling with crystal-clear booking terms.

- **Tone of Voice:** Sunlit, confident, and transparent. Never generic travel-agency cliché or dense legalese.
- **Capitalisation:** Title Case for navigation items, hotel names, and primary CTAs; Sentence case for descriptions, policy notes, and helper text.
- **Action Labels:** Outcome-oriented verbs (`Search Hotels`, `See Availability`, `Book Package Online`, `Pay & Confirm Booking`, `Subscribe`).
- **Numbers & Currencies:** All prices use `tabular-nums` with explicit currency code/symbol (`฿14,800` / `THB 14,800` default) and clear per-night or per-person qualifiers.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

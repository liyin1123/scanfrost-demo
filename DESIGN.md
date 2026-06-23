---
name: Scanfrost
description: Nigerian home appliances brand — fridges, washing machines, ACs, TVs, gas cookers
colors:
  scanfrost-red: "oklch(0.51 0.22 27)"
  scanfrost-red-dark: "oklch(0.44 0.22 27)"
  scanfrost-red-light: "oklch(0.95 0.04 27)"
  ink: "oklch(0.13 0.005 260)"
  ink-muted: "oklch(0.42 0.005 260)"
  ink-faint: "oklch(0.62 0.005 260)"
  bg-white: "oklch(1 0 0)"
  surface: "oklch(0.975 0 0)"
  surface-alt: "oklch(0.95 0 0)"
  border: "oklch(0.91 0 0)"
  border-strong: "oklch(0.82 0 0)"
  product-tile: "oklch(0.13 0 0)"
typography:
  display:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 3.75rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 3vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Sora, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  full: "9999px"
  xl: "12px"
  lg: "8px"
spacing:
  section-y: "5rem"
  container-x: "1.5rem"
  card-pad: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.scanfrost-red}"
    textColor: "{colors.bg-white}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.scanfrost-red-dark}"
    textColor: "{colors.bg-white}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-contact:
    backgroundColor: "transparent"
    textColor: "{colors.scanfrost-red}"
    rounded: "{rounded.full}"
    padding: "6px 16px"
  button-contact-hover:
    backgroundColor: "{colors.scanfrost-red}"
    textColor: "{colors.bg-white}"
  card-product:
    backgroundColor: "{colors.bg-white}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-pad}"
  chip-spec:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
---

# Design System: Scanfrost

## 1. Overview

**Creative North Star: "The Trusted Workshop"**

Scanfrost presents itself as a brand that has earned its place in Nigerian homes — not through marketing gloss, but through product reliability and service reach. The design system carries the weight of real information: prices in Naira, regional dealers, official warranty language. It is a space where a product can be examined honestly.

The system is built on a clean white-and-surface ground with brand red entering only at intent — CTAs, active states, brand marks. The signature product tile inverts this: products float on near-black (`oklch(0.13 0 0)`) in studio-light conditions, isolating each appliance for clear evaluation. Two visual worlds coexist — the white information layer and the dark product stage — held together by the full-radius pill language and Sora's geometric warmth.

This is not the cold minimalism of generic international electronics sites, nor the visual noise of local e-commerce. It is warm authority: approachable enough to feel local, confident enough to feel premium.

**Key Characteristics:**
- Single typeface (Sora), extreme weight contrast — 800 display vs 400 body
- Scanfrost Red appears at punctuation only: CTAs, active states, brand mark, focus rings
- Products staged on near-black (`oklch(0.13 0 0)`) for studio isolation; never on white
- Full-radius pills for all interactive elements — the pill is the brand shape
- Generous section whitespace (`5rem` vertical); rhythm through space, not ornament
- Nigerian context by default: ₦ Naira pricing, Lagos dealer map, warranty and service-centre language

## 2. Colors: The Scanfrost Palette

A single-accent restrained system: white ground, three ink levels for text hierarchy, one accent color that earns its rarity, and a dark-stage surface for product display.

### Primary
- **Scanfrost Red** (`oklch(0.51 0.22 27)`): The single authoritative accent. Used for primary CTAs, active tab indicators, the 2×2 brand mark, focus rings, and wishlist fills when active. Never as a background fill at section scale.
- **Scanfrost Red Deep** (`oklch(0.44 0.22 27)`): Hover state for primary button fills and active interactive elements. Not independently used as a standalone color.
- **Scanfrost Red Whisper** (`oklch(0.95 0.04 27)`): A barely-visible tinted surface, used for link hover backgrounds and subtle brand tinting. Rarely applied.

### Neutral
- **Near-Black Ink** (`oklch(0.13 0.005 260)`): All primary headings, prices, strong body text. The footer uses a near-zero-chroma black; the product-tile dark is a separate token.
- **Muted Ink** (`oklch(0.42 0.005 260)`): Secondary text — nav links at rest, product descriptions, icon strokes, sub-labels.
- **Faint Ink** (`oklch(0.62 0.005 260)`): Tertiary text — chevron icons, supporting footnotes, placeholder context. Meets 4.5:1 contrast against white at this value.
- **True White** (`oklch(1 0 0)`): Page background and card surfaces.
- **Surface** (`oklch(0.975 0 0)`): Subtle alternating section tint; nav item hover backgrounds.
- **Surface Alt** (`oklch(0.95 0 0)`): Featured Products section background; deeper neutral step.
- **Border** (`oklch(0.91 0 0)`): Default borders on cards, chips, trust icon containers, section dividers.
- **Border Strong** (`oklch(0.82 0 0)`): Ghost button borders; stronger separators.
- **Product Tile Dark** (`oklch(0.13 0 0)`): The dark-stage background for product image containers and the hero product grid. Not used as a text background.

**The One-Red Rule.** Scanfrost Red is a punctuation mark, not a wash. If a screen starts to feel red, the balance has broken. The dominant surface is always white or a neutral step. Red enters at exactly one active element per region.

## 3. Typography

**Display / Body Font:** Sora (Google Fonts, weights 400 / 500 / 600 / 700 / 800)

A single-family system. Sora is geometric sans-serif with subtly rounded terminals — readable at small sizes on mobile screens, authoritative at large display sizes. Hierarchy is carried entirely by weight and size contrast, not by typeface pairing. No serif, no mono accompanies it.

**Character:** Mechanically grounded but slightly warm. At 800 weight it commands a page; at 400 it recedes cleanly. The lack of a paired decorative face keeps the system reading as direct and purposeful rather than editorial.

### Hierarchy
- **Display** (800, `clamp(2.6rem, 5vw, 3.75rem)`, leading 1.1, tracking −0.02em): Hero H1. One instance per page. `text-wrap: balance` applied for even line breaks.
- **Headline** (700, `clamp(1.25rem, 3vw, 1.5rem)`, leading 1.2): Section H2s — "Shop by Category", "Featured Products". Used sparingly; not every block earns a headline.
- **Title** (700, `1.125rem`, leading 1.3): Product card names, sub-section headings, article titles.
- **Body** (400, `1rem`–`1.0625rem`, leading 1.6): Descriptions and prose. Max line length 65ch in paragraph blocks.
- **Label** (600, `0.8125rem`, leading 1.4): Navigation links, button text, tab labels, chip text, small supporting UI. The workhorse weight of the system.

**The Weight-Contrast Rule.** Any pairing of a heading element with body text must span at least 300 font-weight units (e.g. 800 display with 400 body; 700 title with 400 description). A 600/500 pairing collapses distinction at small mobile sizes — prohibited.

## 4. Elevation

Flat by default. Depth is communicated through surface-color steps (white → surface → surface-alt) and border presence, not decorative shadows. Two shadow patterns are active in the system.

### Shadow Vocabulary
- **Hover Lift** (`0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1)`): Applied to product cards and category tiles on `:hover`. Signals that the element can be clicked. Never applied to inert surfaces.
- **Scroll Hairline** (`0 1px 0 0 oklch(0.91 0 0)`): The sticky header's scroll state — a 1px-height border-color shadow that appears when content scrolls under the header. Not a drop shadow; a separator.

**The Flat-By-Default Rule.** Every surface starts without shadow. A shadow signals affordance (hover) or positional separation (sticky header). Adding a shadow to a non-interactive, non-sticky element is prohibited — it trains users to misread what can be clicked.

## 5. Components

Components are direct and familiar: recognizable pill shapes, honest borders, brand red reserved for the most important action per region.

### Buttons
The pill shape (`border-radius: 9999px`) is non-negotiable — it is the brand's interactive signature. All buttons use it; no rectangular or lightly-rounded alternatives.

- **Primary** (`bg-scanfrost-red, text-white`, `padding: 12px 24px`): The dominant CTA — "Explore Products", "View Product". One per visual region.
- **Hover state**: background shifts to `scanfrost-red-dark`. No scale or translate animation.
- **Ghost** (`border: 1.5px solid border-strong, text-ink`, `padding: 12px 24px`): Secondary actions — "Find a Dealer". Border darkens to near-black on hover.
- **Contact** (`border: 1.5px solid scanfrost-red, text-scanfrost-red`, `padding: 6px 16px`): Nav-register action. Fills red on hover. Smaller padding to fit the header.
- **Focus**: `outline: 2px solid scanfrost-red; outline-offset: 2px` on all buttons.

### Feature Chips
Non-interactive spec labels on product cards. Border-only pill, no fill.

- **Shape**: `border-radius: 9999px`, `padding: 2px 8px`
- **Color**: `border: 1px solid border`, `color: ink-muted`, `font-size: 0.6875rem`, `font-weight: 500`
- Typical content: capacity (518L), technology (Inverter), function (No Frost)

### Product Cards
The central repeating unit. White surface, xl radius (12px), flat at rest, hover lift.

- **Image container**: `background: oklch(0.13 0 0)`, square aspect ratio, product with `object-contain` and `24px` padding — the floating-appliance pattern. Never clip the product; never use a white product-tile background.
- **Wishlist button**: Circular `32×32px` button overlaid at top-right of the dark tile. `background: rgba(255,255,255,0.15)` with `backdrop-filter: blur(4px)`. Fills with brand red when active.
- **Price**: Title weight (700), full ink — price is primary information, never muted.
- **CTA strip**: Brand-border ghost pill spanning full card width. Fills red on hover.

### Category Tiles
Smaller product-staging surfaces matching the product card's dark-tile pattern.

- **Image container**: `background: oklch(0.13 0 0)`, square, `object-contain p-5`
- **Outer container**: `border: 1px solid border`, `background: surface`, `border-radius: 12px`
- **Hover**: `border-color: rgba(scanfrost-red, 0.30)`, hover lift shadow
- **Label row**: `font-size: 0.8125rem`, 600 weight, ink color, with right-aligned chevron that shifts to brand red on hover

### Navigation Header
64px sticky header. White background, `z-index: 50`. Scroll shadow (hairline border) activates at 8px scroll offset.

- **Logo**: 2×2 grid of four `11×11px` red squares (rx 2) + "Scanfrost" text at 700 weight
- **Desktop links**: `0.8125rem` / 500 / `ink-muted` → `ink` on hover. No underline; color shift is the indicator.
- **Contact button**: Ghost brand-pill at far right of the desktop nav row.
- **Mobile drawer**: Full-width white panel below the header, triggered by hamburger icon. Links use surface-colored hover backgrounds. Contact pill appears at bottom of drawer.

### Trust Strip
A 4-item grid (2×2 on mobile, 4-column on desktop). Each item: circular icon container + title + description.

- **Icon container**: `44×44px`, `border-radius: 50%`, `background: surface`, `border: 1px solid border`, `color: ink-muted`, stroke-style SVG icons at 20px
- **Title**: `0.875rem` / 700 / ink
- **Description**: `0.8125rem` / 400 / ink-muted, snug leading

## 6. Do's and Don'ts

### Do:
- **Do** use Scanfrost Red exclusively for interactive intent — primary CTAs, active states, brand marks, focus outlines. One per region. Scarcity is the source of authority.
- **Do** stage every product image on near-black (`oklch(0.13 0 0)`) with `object-contain` and at least 24px padding. Never crop an appliance. Never place a product image on a white or tinted background.
- **Do** display all prices in ₦ Naira format with comma separators (e.g. ₦1,280,000) — Nigerian context is not optional.
- **Do** apply `text-wrap: balance` to H1–H3 elements for even line breaks.
- **Do** maintain the single-typeface system — weight contrast (800 ↔ 400) carries hierarchy. Adding a second face introduces a voice the brand hasn't earned.
- **Do** use full-radius pills for all buttons and chips — the pill is the system's interactive signature.
- **Do** use `@supports (animation-timeline: view())` guards for scroll-driven reveals — never gate content visibility on an unsupported animation.

### Don't:
- **Don't** use gradient text (`background-clip: text` with a gradient fill) — explicitly prohibited per PRODUCT.md anti-references.
- **Don't** use glassmorphism as a decorative pattern — no frosted-panel sections, no glass card grids.
- **Don't** add a small uppercase tracked eyebrow above every section heading — AI scaffold, not Scanfrost brand voice. One deliberate brand-register kicker (e.g. "Smart Home Appliances" in the hero) is voice; an eyebrow on every section is grammar.
- **Don't** use Scanfrost Red as a section background fill or a tonal surface wash — it must remain a punctuation mark.
- **Don't** show lifestyle images (people, kitchen interiors, room decor) in product tiles or category cards — electronics and appliances only.
- **Don't** add shadows to non-interactive or non-sticky elements — shadows signal affordance, not depth.
- **Don't** introduce a second typeface — no paired serif, no monospace label font alongside Sora.
- **Don't** replicate generic international electronics cold-minimalism (zero warmth, no pricing context, no local dealer anchoring) — explicit PRODUCT.md anti-reference.
- **Don't** replicate cluttered local e-commerce patterns (competing CTAs, excessive promotional banners, dense misaligned product grids, low-trust visual noise).

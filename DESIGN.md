---
name: Plan B Foundation Website
description: The first public expression and proving ground of the Civic Digital Commons system.
colors:
  civic-sky: "#4f97e9"
  lugano-night: "#082952"
  commons-gold: "#ffb604"
  network-cyan: "#23f5ff"
  assembly-violet: "#7468ff"
  signal-pink: "#ff5db1"
  warm-canvas: "#fffefa"
  cool-canvas: "#f3f9ff"
  panel: "#fcfcfc"
  civic-ink: "#030b20"
  civic-mist: "#b0d3f1"
  civic-coral: "#e15364"
  bitcoin-orange: "#f7931a"
  dark-canvas: "#171717"
  shadow-black: "#000000"
typography:
  display:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(3rem, 8vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.08
  headline:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(2rem, 5vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.12
  title:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(1.12rem, 2vw, 1.45rem)"
    fontWeight: 700
    lineHeight: 1.15
  body:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.08em"
  navigation:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 700
    lineHeight: 1.2
  action:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 800
    lineHeight: 1.2
  lede:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "clamp(1rem, 2vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.5
  kicker:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 800
    lineHeight: 1.2
  mark:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 800
    lineHeight: 1.2
  metadata:
    fontFamily: "Inter, Segoe UI, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 800
    lineHeight: 1.2
  code:
    fontFamily: "Consolas, SFMono-Regular, monospace"
    fontSize: "0.9em"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  lede: "10px"
  card: "12px"
  panel: "16px"
  mark: "14px"
  pill: "999px"
spacing:
  xs: "10px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "28px"
  section: "56px"
components:
  button-primary:
    backgroundColor: "{colors.lugano-night}"
    textColor: "{colors.warm-canvas}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.62rem 0.95rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.lugano-night}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.58rem 0.9rem"
    height: "2.75rem"
  card:
    backgroundColor: "{colors.cool-canvas}"
    textColor: "{colors.civic-ink}"
    rounded: "{rounded.card}"
    padding: "20px"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.civic-ink}"
    rounded: "{rounded.panel}"
    padding: "28px"
---

# Design System: Plan B Foundation Website

## Overview

**Creative North Star: "The Civic Digital Commons"**

This website is the first public proving ground for technology that a city and its people can call their own. It must feel open, capable, curious, grounded, and collective: credible enough for public servants and hackers, approachable enough for citizens who are only beginning to explore the subject. The light theme is the primary expression, using an open white field, dark civic typography, and precise blue structure with small flashes of electric color.

The interface is lightly layered, gently rounded, and quietly tactile. It is not bunker-like, crypto-bro, bureaucratic, or promotional. Neon cyan, violet, and pink appear mainly as shared gradient energy, focus signals, and small marks; they do not compete as independent brand voices. Dark mode is a supported alternative for preference and context, not the default identity.

Reusable decisions proven here must be upstreamed into `lugano-planb-vite-theme`; site-specific editorial compositions remain in this repository. The shared theme's DESIGN.md is the canonical reusable authority, while this file keeps local design tools aligned with the same system.

**Key Characteristics:**

- White-first civic clarity with a fully supported dark alternative.
- Strong navy typography, civic blue structure, and selective commons gold.
- Electric gradient details used as connective tissue, never as visual noise.
- Rounded, layered surfaces with restrained ambient lift.
- Dense enough for serious information, open enough for curious newcomers.

## Colors

The palette uses navy and blue for durable structure, gold for selective emphasis, and a compact electric gradient for communal energy.

### Primary

- **Civic Sky** (`civic-sky`): the main interactive and structural blue for borders, emphasis, and state changes.
- **Lugano Night** (`lugano-night`): the authoritative deep navy for strong text, headings, marks, and primary actions.

### Secondary

- **Commons Gold** (`commons-gold`): a scarce signal for civic opportunity, Bitcoin context, and moments that merit attention.

### Tertiary

- **Network Energy** (`network-cyan`, `assembly-violet`, `signal-pink`): a coordinated gradient vocabulary for focus rings, progress bars, dots, and small identity gestures. Use the trio together more often than as three unrelated accents.

### Neutral

- **Warm Canvas** (`warm-canvas`): the primary page ground.
- **Cool Canvas** (`cool-canvas`): the secondary ground and cool atmospheric layer.
- **Quiet Panel** (`panel`): the light surface for cards and controls.
- **Civic Ink** (`civic-ink`): the primary light-theme text color.
- **Civic Mist** (`civic-mist`): the pale blue atmospheric layer used through documented opacity steps.
- **Dark Canvas** (`dark-canvas`) and **Shadow Black** (`shadow-black`): structural dark-mode depth tokens.

Dark mode switches the canvas to Dark Canvas (`#171717`), panels to warm black (`#211d1d`), primary text to white, Civic Sky to Civic Coral (`#e15364`), and Commons Gold to Bitcoin Orange (`#f7931a`). The electric cyan, violet, and pink remain stable so focus and identity survive the mode change.

**The White Commons Rule.** New surfaces begin in the light theme unless the host product or user preference explicitly selects dark mode.

**The One Signal Rule.** A composition may use navy and blue freely, but gold or the electric gradient carries the single exceptional signal; do not scatter both across every element.

## Typography

**Display Font:** Inter (with Segoe UI, Arial, and sans-serif fallbacks)  
**Body Font:** Inter (with Segoe UI, Arial, and sans-serif fallbacks)  
**Label/Mono Font:** Consolas or SFMono-Regular for code only

**Character:** A single robust sans-serif family keeps civic information direct and technically credible. Scale, weight, and casing create hierarchy; decorative font pairing does not.

### Hierarchy

- **Display** (800, fluid display scale, 1.08): short hero statements, balanced to roughly 14–15 characters per line where the layout permits.
- **Headline** (800, fluid headline scale, 1.12): section propositions and primary content divisions in solid Lugano Night or the dark-theme foreground.
- **Title** (700, fluid title scale, 1.15): card and timeline titles with compact line spacing.
- **Body** (400, base text scale, 1.6): explanatory prose, generally constrained to 40–56rem for readable measure.
- **Label** (800, compact label scale, 0.08em tracking, uppercase): eyebrows, kickers, metadata, and short process markers.
- **Supporting UI steps** (`0.75rem`, `0.78rem`, `0.88rem`, `0.9rem`, `0.92rem`): metadata, kickers, compact actions, marks, and navigation respectively.
- **Lede** (`clamp(1rem, 2vw, 1.35rem)`, 1.5): responsive introductory copy.
- **Code** (`0.9em`, 1.5): code fragments only, using Consolas or SFMono-Regular.

**The Weight Before Ornament Rule.** Establish hierarchy through size, weight, spacing, and measure before adding gradient text or decorative effects.

## Layout

The system uses a centered container capped at 1180px with 20px desktop gutters and 12px mobile gutters. Sections follow a 56px vertical rhythm, panels use 28px internal spacing, and repeating grids use a compact 16px gap. Two-column content collapses to one column below 720px; auto-fit collections retain cards at roughly 15–18rem minimum widths.

The hero is stacked on small screens and becomes an asymmetric two-column composition from 960px: the title owns the left, while the theme control and lede settle on the right. Navigation wraps rather than truncates. Timeline geometry simplifies from a labeled two-column rail to a single-column rail on mobile. Container queries may refine an individual card without coupling it to the page viewport.

The website may add editorial layouts such as the 1.65:0.75 mandate split, but these additions must reuse shared spacing, surfaces, typography, and responsive behavior rather than forming a second visual system.

**The Open Edge Rule.** Preserve breathing room around serious content; density belongs inside structured grids, not against the viewport edge.

## Elevation & Depth

Depth is lightly layered and ambient. Panels combine a cool tonal shift, a faint border, a soft navy shadow, and a subtle inset highlight. Cards sit one level lower and lift by only 1–2px on hover. Dark mode removes glossy inset treatment and relies on restrained charcoal layering and shadow.

### Shadow Vocabulary

- **Panel ambient** (`0 18px 44px rgba(8, 41, 82, 0.08), 0 1px 0 rgba(255, 255, 255, 0.84) inset`): separates major sections from the page without making them float.
- **Card resting** (`inset 0 1px 0 rgba(255, 255, 255, 0.72), 0 10px 24px rgba(8, 41, 82, 0.06)`): gives small surfaces quiet tactility.
- **Card hover** (`0 14px 28px` with a 10% Civic Sky tint): pairs with a 2px lift to acknowledge interaction.

**The Quiet Lift Rule.** Shadows explain grouping and state; they never create glossy product mockups or dramatic floating slabs.

## Shapes

Lede backplates use 10px corners; cards use gently rounded 12px corners; major panels use 16px; small identity marks use 14px; actions and status controls use full pill geometry. Borders are thin and blue-tinted in light mode, neutral and low-contrast in dark mode. Circular gradient dots and short masked gradient bars are the recurring signature geometry.

**The Rounded, Not Soft Rule.** Corners make technical surfaces approachable, but silhouettes remain precise and compact rather than inflated or playful.

## Components

### Buttons

- **Shape:** compact pill controls with a minimum height of 2.75rem for a 44px default interaction target.
- **Primary:** Lugano Night ground with Warm Canvas text and 0.62rem by 0.95rem padding.
- **Secondary:** Quiet Panel ground, blue-tinted border, and Lugano Night text.
- **Hover / Focus:** lift by 1px, retain an AA-compliant dark action ground, and use a 2px Assembly Violet focus outline with 3px offset.

### Cards / Containers

- **Corner Style:** 12px cards inside 16px panels.
- **Background:** cool, nearly white tonal layers in light mode; warm charcoal layers in dark mode.
- **Shadow Strategy:** ambient at rest and slightly stronger only for interactive cards.
- **Border:** a faint Civic Sky tint that strengthens on hover.
- **Internal Padding:** 20px for cards and 28px for panels.

### Navigation

Navigation is a flexible, wrapping row of compact bold links. The brand uses a small electric gradient dot; the principal action is a bordered pill. Links move from softened Civic Ink to Lugano Night on hover, with the common violet focus treatment.

### Hero

The hero pairs a photographic civic context with restrained atmospheric gradients. A compact eyebrow and electric rule introduce the display statement. On wide screens, the lede becomes the counterweight to the title rather than simply stacking beneath it.

### Theme Toggle

The theme toggle is a labeled pill with a small gradient status dot. It must expose the next action in its label, persist an explicit preference, respect the system preference when unset, and remain fully usable with keyboard and reduced motion.

### Timeline

The timeline uses a thin blue rail and compact gradient nodes. Labels remain typographically strong while explanatory text stays soft. On narrow screens the rail moves to the left edge and the content becomes a single readable flow.

### Editorial Note

The site-specific note uses a subtle 1px Commons Gold inline rule, a 9% gold-tinted ground, and the shared soft-text color. It may support context or caveats, but must not become an alert style or promotional banner.

## Do's and Don'ts

### Do:

- **Do** begin with Warm Canvas, Civic Ink, Lugano Night, and Civic Sky before reaching for additional color.
- **Do** use the electric trio as a shared gradient, small focus signal, or connective mark.
- **Do** keep hierarchy decisive with bold headings, measured prose, and compact labels.
- **Do** preserve keyboard focus, reduced-motion behavior, responsive collapse, and explicit light/dark preference.
- **Do** prototype accepted system changes here, then upstream reusable decisions into the theme package.

### Don't:

- **Don't** use bunker language: avoid oppressive black slabs, military dashboards, terminal cosplay, or security-theater styling.
- **Don't** imitate crypto-bro aesthetics with speculative glow, coin imagery, luxury gradients, or hype-driven calls to action.
- **Don't** mimic bureaucracy with dense formality, anonymous institutional blue, rigid document chrome, or passive language.
- **Don't** turn the system into marketing with oversized claims, ornamental statistics, or conversion-pattern clutter.
- **Don't** let cyan, violet, pink, gold, coral, and blue all compete independently in one composition.

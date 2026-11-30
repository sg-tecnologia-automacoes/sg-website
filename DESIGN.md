---
name: SG Tecnologia e Automações
description: One continuous illustrated descent through the stack, in daylight and the SG brand palette.
colors:
  ground: "#f4f5f8"
  stone: "#e4e6ee"
  ink: "#15243c"
  soft: "#33405a"
  cyan: "#00d8ea"
  blue: "#0064f5"
  violet: "#851cff"
  indigo: "#36119f"
typography:
  display:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(40px, 5.6vw, 108px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.34em"
  headline:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(32px, 3vw, 54px)"
    fontWeight: 760
    lineHeight: 1.03
    letterSpacing: "-0.034em"
  headline-finale:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(38px, 4.6vw, 84px)"
    fontWeight: 760
    lineHeight: 1.03
    letterSpacing: "-0.034em"
  title:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(16px, 1.18vw, 19px)"
    fontWeight: 760
    letterSpacing: "-0.012em"
  body:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(16px, 1.1vw, 18px)"
    fontWeight: 500
    lineHeight: 1.6
  lead:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.38vw, 22px)"
    fontWeight: 500
    lineHeight: 1.48
    letterSpacing: "-0.01em"
  label-section:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "12.5px"
    fontWeight: 800
    letterSpacing: "0.16em"
  label-services:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "clamp(12px, 1.05vw, 16px)"
    fontWeight: 800
    letterSpacing: "0.42em"
  label-nav:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.01em"
  label-button:
    fontFamily: "Manrope Variable, Manrope, system-ui, sans-serif"
    fontSize: "13.5px"
    fontWeight: 700
    letterSpacing: "0.01em"
rounded:
  flag: "2px"
  control: "3px"
  lang: "4px"
  card: "6px"
spacing:
  gutter-mobile: "16px"
  cta-gap: "10px"
  rule-gap: "18px"
  card-padding: "18px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    typography: "{typography.label-button}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "42px"
  button-primary-hover:
    backgroundColor: "{colors.indigo}"
    textColor: "#ffffff"
  button-ghost:
    backgroundColor: "rgba(255, 255, 255, 0.55)"
    textColor: "{colors.ink}"
    typography: "{typography.label-button}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "42px"
  button-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  nav-cta:
    textColor: "{colors.ink}"
    typography: "{typography.label-nav}"
    rounded: "{rounded.control}"
    padding: "9px 14px"
  nav-cta-hover:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
  copy-card-mobile:
    backgroundColor: "rgba(244, 245, 248, 0.9)"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "18px"
  legal-plate:
    backgroundColor: "rgba(244, 245, 248, 0.9)"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "3px 10px"
---

# Design System: SG Tecnologia e Automações

## Overview

**Creative North Star: "The Daylight Descent"**

The site is one continuous illustrated painting read from top to bottom: the app city at the surface, then mobile apps, SaaS, automation and infrastructure below it, each scene joined to the next by drawn rock strata, with a single luminous data stream falling through every layer into a horizon of London, Zurich and Rio de Janeiro. The illustration carries the world; type and controls sit on it as quiet, precise instruments. The painting is angular and shard-cut, with fine grain and cool rim light, in pale stone, porcelain and Midnight structure lit by cyan and electric-blue glass.

Density is low and cinematic: each scene is a full-width raster at its native 2752:1536 ratio, and copy occupies one side of it (about a third of the width) on a soft light plate. Everything that moves (the stream, particles, drones, birds, glows) is an overlay placed in percent of its painting, so it stays locked to the art at every size. Motion is the signature, and it always degrades to a complete still page under reduced motion.

The world is strictly cool daylight. It refuses the agency template (split hero with a phone mock, a row of service cards, a logo strip) and any warm colour.

**Key Characteristics:**
- One painting, many scenes: full-bleed rasters joined by a shared strata band, never boxed sections.
- One light source: the cyan to blue data stream is continuous through every scene and seam.
- Brand palette only: Midnight ink, Cyan, Electric Blue, Violet, Deep Indigo on pale cool stone.
- Manrope throughout: a wide-tracked uppercase title, normal-width copy.
- Small 3px corners on controls; soft, coloured, diffuse shadows only.
- Every overlay is positioned in percent of its illustration.

## Colors

A cool daylight palette taken from the SG logo sheet: pale stone grounds, Midnight ink, and four luminous brand hues used as light rather than as fills.

State colour outside the brand palette: **Danger #c4234a**, used only for form error text and invalid field borders in the onboarding; never decorative.

### Primary
- **Electric Blue** (ground of every primary action): the filled "Start a project" button, the focus ring, the core of the light stream.

### Secondary
- **Deep Indigo**: primary button hover, the services line under the title, and the in-house product note at the foot of a section.

### Tertiary
- **Cyan**: light, never text. Glows, the start of the gradient rule, stream highlights, particles, the cursor lamp and the selection tint.
- **Violet**: accent light. Violet glows, the end of the gradient rule, a share of pixel particles.

### Neutral
- **Ground (pale porcelain)**: page background, nav bar, light plates behind copy, mobile cards.
- **Stone**: secondary cool surface in the palette; the rock tone of the world.
- **Midnight Ink**: all headings and controls' text and outlines; ghost button hover fill; structures in the art.
- **Soft Slate**: body paragraphs and the hero lede on light plates.

### Named Rules
**The No Warm Colour Rule.** Nothing warm enters the palette, the overlays or the art; the world is lit by cyan and blue glass in daylight.

**The Light Not Paint Rule.** Cyan and Violet appear as light (glows, streaks, particles, the rule gradient), never as text colour or flat fills.

**The Plate Rule.** Copy never sits directly on painted detail: desktop copy gets a radial ground-colour plate (about 82% to 50% opacity, denser on darker paintings), and mobile copy becomes a 90% ground card.

## Typography

**Display Font:** Manrope Variable (with Manrope, system-ui)
**Body Font:** Manrope Variable (same family)

**Character:** One geometric grotesque doing two jobs: spread wide and uppercase for the company name, tight and plain for everything that has to be read.

### Hierarchy
- **Display** (700, clamp 40 to 108px, line-height 1, tracking 0.34em widening on scroll): the company title in the hero only, uppercase, letters rising one by one on load. On mobile it drops to 9.4vw with 0.12em tracking so it stays on one line.
- **Headline** (760, clamp 32 to 54px, line-height 1.03, tracking -0.034em): one per scene, a point of view that contains the service name; the service name's words are set in Electric Blue (`.acc`). The finale headline steps up to clamp 38 to 84px.
- **Lead** (500, clamp 18 to 22px, line-height 1.48, Midnight): the opening paragraph of each scene; the most-read text after the headline.
- **Title** (760, clamp 16 to 19px, tracking -0.012em): short claim heading a block.
- **Body** (500, clamp 16 to 18px, line-height 1.6, max 62ch): explanatory copy in Soft Slate. 16px is the floor at every width; deliverable list items use the same size at 620 in Midnight.
- **Label, section** (800, 12.5px, tracking 0.16em, uppercase, Deep Indigo): "What you get", "Built with", "How a project runs"; it labels a list below it, never a kicker above a headline.
- **Label, services line** (800, clamp 12 to 16px, tracking 0.42em, uppercase, Deep Indigo): the four services under the hero title. It is content, set below the title, not a kicker above a heading.
- **Label, nav and buttons** (600 to 700, 13 to 13.5px, tracking 0.01em): navigation links, buttons.

### Named Rules
**The One Wide Line Rule.** Wide uppercase tracking belongs to the hero title and the services line under it; every other heading is set tight and in sentence case.

**The Real Text Rule.** All copy is live text in four locales, never baked into the art; layouts must hold the longest locale (German, French).

## Layout

Each scene is a section whose height equals the painting's height at full width (100vw × 1536/2752). Copy blocks are absolutely positioned in percent of the scene: left copy at 6%, right copy at 61%, top 25%, width about a third (max 520px); the finale copy is centred at 62% width (max 760px). Between scenes, a zero-height seam carries a strata band (aspect 2400:586) centred on the join, mirrored on alternate joins, with the stream continuing through its opening.

The nav is fixed, 64px tall, a three-column grid: section links left, SG mark centred, language flags and "Start a project" right. It fades from a ground-colour gradient over the hero to a solid 90% ground bar once the hero is left behind. Below 1100px the section links hide and the mark moves left.

Below 768px each painting is held at least 92svh tall and centred horizontally (cropped at the sides, not squashed). Copy becomes a card anchored to the bottom of its scene (16px gutters, 5% from the bottom) so the painted service stays visible above it; the finale card sits near the top instead. The nav drops to 56px and hides its CTA.

Spacing is small and consistent: 10px between buttons, 18px around the gradient rule, 20px above each block title, 22px above the hero actions.

## Elevation & Depth

Depth comes from the painting itself and from light, not from stacked surfaces. The interface is flat; shadows are soft, diffuse and tinted with Midnight or the brand blue, used to lift a few controls off busy art.

### Shadow Vocabulary
- **Primary glow** (`box-shadow: 0 8px 20px -10px rgba(0, 100, 245, 0.7), 0 1px 2px rgba(21, 36, 60, 0.2)`): the primary button at rest; on hover it shifts to an indigo glow and the button rises 2px.
- **Mobile card** (`box-shadow: 0 10px 30px -18px rgba(21, 36, 60, 0.5)`): mobile copy cards over the art.
- **Nav hairline** (`box-shadow: 0 1px 0 rgba(21, 36, 60, 0.08)`): the solid nav bar once scrolled.
- **Drone lift** (`filter: drop-shadow(0 6px 10px rgba(21, 36, 60, 0.18))`): floating drone sprites.

### Named Rules
**The Light Is Depth Rule.** Layers read as deeper because of glows, mist and the stream, not because of shadows on UI. Radial glows breathe slowly (3.1 to 4.6s) in cyan, violet or white mist.

## Shapes

Controls have barely softened corners (3px): buttons, nav CTA, skip link, legal plates. Language flag links use 4px, flags 2px, mobile copy cards 6px. Glows and the cursor lamp are perfect circles. The one ornament is the gradient rule: 120 × 2px, cyan to blue to violet, drawn in from its start edge under each headline.

## Components

### Buttons
Compact, confident and quiet; the art does the talking.
- **Shape:** gently squared (3px), 42px tall, 0 18px padding.
- **Primary:** Electric Blue fill, white 700 text, blue glow shadow. Hover: Deep Indigo fill, rises 2px, indigo glow.
- **Ghost:** 55% white fill, Midnight text, 1px inset Midnight outline at 50%. Hover: solid Midnight fill, white text.
- **Focus:** 2px Electric Blue outline, 3px offset, on every focusable element.
- **Transitions:** colour 0.3s; lift 0.4s on the house easing. Reduced motion removes the lift.

### Navigation
- Links at 78% opacity, 100% on hover. The SG mark (30px tall) is centred. Language switch: four flags at 55% opacity; the current locale is full opacity with a 1.5px Midnight ring. "Start a project" is an outlined 3px control that fills Midnight on hover.

### Cards / Containers
- **Desktop:** no card. Copy floats on a radial ground-colour plate that fades to transparent.
- **Mobile:** 90% ground card, 6px radius, 18px padding, mobile card shadow, anchored to the bottom of the scene.

### Copy Block (signature)
Headline, gradient rule, then title and paragraph pairs, optional Deep Indigo note. Every line reveals by sliding up out of its own mask (1000ms, 80ms stagger), the rule draws in (1100ms), actions fade up (900ms).

### The Stream (signature)
Canvas streaks in white, cyan and electric blue falling through each scene and through every seam's opening, screen-blended and feathered at the edges; the seam fill is unfeathered at the sides so the opening is filled edge to edge. Particles per scene: wisps, the logo's pixel squares, spray, server blinks, water shimmer.

### Motion
House easing `cubic-bezier(0.2, 0.8, 0.2, 1)` for all reveals. Eased momentum scroll; hero art parallaxes at 0.32 and hero copy at 0.55 of scroll, title tracking widens on scroll. Drones drift and glide away from the cursor; birds cross the sky. A soft cyan cursor lamp follows fine pointers. Under `prefers-reduced-motion` all of it stops and a single still frame is painted.

## Do's and Don'ts

### Do:
- **Do** place every overlay (glow, stream, particles, drones, copy) in percent of its illustration so it stays locked to the painting.
- **Do** put copy on a ground-colour plate (desktop) or a 90% ground card (mobile); thicken the plate on darker paintings.
- **Do** keep the stream continuous: every new scene and seam carries it through.
- **Do** use Electric Blue for the one primary action and Midnight for outlined secondary actions, both at 3px radius.
- **Do** use the house easing `cubic-bezier(0.2, 0.8, 0.2, 1)` and give every motion a still reduced-motion state.
- **Do** keep all copy as live text that fits the longest of the four locales.

### Don't:
- **Don't** introduce warm colours, or colours outside the brand palette.
- **Don't** set text in Cyan or Violet; they are light.
- **Don't** box the services into a row of cards, a split hero with a phone mock, or a logo strip.
- **Don't** add hard offset shadows or heavy elevation; shadows stay soft and tinted.
- **Don't** add wide-tracked uppercase labels above headings; wide tracking belongs to the hero title and its services line.

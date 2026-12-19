---
name: NearBuddy public website
description: Ice-violet surfaces, aubergine type, and a glass-and-metal sculpture for nearby discovery.
colors:
  iris: "#4730ac"
  deep-iris: "#342079"
  violet: "#4c359e"
  deep-violet: "#372773"
  champagne-gold: "#f6d08a"
  warm-sand: "#f2e7da"
  frost: "#faf9ff"
  ice-violet: "#efecfc"
  paper: "#ffffff"
  aubergine: "#1e1733"
  soft-aubergine: "#514863"
  lavender-line: "#e0dbef"
  midnight: "#221947"
  pressed-lilac: "#eee4ff"
typography:
  hero:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 6.3vw, 6rem)"
    fontWeight: 750
    lineHeight: 0.93
    letterSpacing: "-.035em"
  section:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4.25vw, 4.1rem)"
    fontWeight: 740
    lineHeight: 0.98
    letterSpacing: "-.035em"
  document-title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 5vw, 4rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-.035em"
  body:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: "17px"
    lineHeight: 1.65
  navigation:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: ".9rem"
    fontWeight: 600
  action:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: ".95rem"
    fontWeight: 600
  illustration-control:
    fontFamily: "system-ui, -apple-system, sans-serif"
    fontSize: ".88rem"
    fontWeight: 650
rounded:
  sm: ".5rem"
  lg: "1rem"
  xl: "1.5rem"
  full: "9999px"
  scene: "clamp(20px, 2.9vw, 40px)"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(3.5rem, 8vw, 7rem)"
  panel-inset: "clamp(1.5rem, 5vw, 4.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.iris}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    rounded: "{rounded.full}"
    padding: ".65rem 1.25rem"
  button-primary-hover:
    backgroundColor: "{colors.deep-iris}"
  text-action:
    textColor: "{colors.violet}"
  site-navigation:
    backgroundColor: "#fbfafff3"
    textColor: "{colors.soft-aubergine}"
    typography: "{typography.navigation}"
  document-navigation:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.soft-aubergine}"
    rounded: "{rounded.lg}"
    padding: "18px"
  document-callout:
    backgroundColor: "{colors.ice-violet}"
    textColor: "{colors.aubergine}"
    rounded: "{rounded.lg}"
    padding: "24px 28px"
  illustration-control:
    backgroundColor: "transparent"
    textColor: "#f7f0ff"
    typography: "{typography.illustration-control}"
    rounded: "999px"
    padding: ".35rem clamp(.7rem, 2vw, 1.35rem)"
  illustration-control-pressed:
    backgroundColor: "{colors.pressed-lilac}"
    textColor: "{colors.midnight}"
---

# Design System: NearBuddy public website

## Overview

**Creative North Star — “Crossing Orbits”**

A violet glass heart and a champagne-metal orbit give the homepage a single, tangible image of two people crossing paths. The flat frost canvas gives that image room, and broad, closely set display type carries the same sense of scale into the text.

The public navigation, policy pages, and help pages share the palette and typography. White reading surfaces, visible links, and fine dividers make those pages easy to scan. The dark discovery illustration groups its three states as one coherent scene.

**Key Characteristics**

- Aubergine type on light violet fields, with iris actions.
- Rounded studio imagery and fine, flat dividers.
- Quiet, bordered reading surfaces for policy and support content.

## Colors

Near-white fields lead the palette, with violet for action and champagne for warmth.

### Primary

Iris fills the principal action and deep iris takes its hover state. Violet is used for inline links, outline icons, and the emphasized line of the hero. Deep violet marks headings within documents and the current policy link.

### Secondary

Champagne gold identifies the heart mark and gives focus on the dark discovery illustration a clear edge. Warm sand sets off the closing download panel. Pressed lilac fills the current discovery control against its midnight scene.

### Neutral

Frost is the public canvas. Ice violet groups title bands, reading callouts, and the homepage privacy panel. Paper supports document navigation and body copy. Aubergine carries headlines, soft aubergine carries supporting text, and lavender lines divide content. Midnight grounds the shared footer.

## Typography

Bricolage Grotesque supplies the display and heading roles. It is self-hosted from Google Fonts as a variable WOFF2 with weights 400–800. The bundled license is at `assets/fonts/OFL-Bricolage-Grotesque.txt`. The system sans stack carries long-form prose, controls, and labels.

- The homepage display uses weight 750 and a tight .93 line height. At 830px and below, it uses `clamp(2.8rem, 6.6vw, 4rem)`. At 640px and below, the preferred value grows to 10.4vw.
- The journey and privacy section titles use weight 740 with a .98 line height. Document titles use weight 800 with a 1.12 line height.
- Document body copy uses 17px with a 1.65 line height. The homepage lede uses a 38-character measure, a 1.55 line height, and `clamp(1rem, 1.55vw, 1.24rem)`.
- Navigation labels use .9rem at 600. Action labels use .95rem at 600, and the discovery controls use .88rem at 650.

## Layout

A 1280px maximum shared container uses a fluid 20–48px gutter. The larger desktop column holds the hero art and the journey figure. At 830px, those pairs become equal-width columns and the main navigation switches to its compact layout. At 640px, the homepage becomes a single column and the benefit strip becomes three rows.

Documents pair a 260px sticky sidebar with an article capped at 760px. At 900px they stack in source order, with the sidebar above the article. The footer moves from three columns to two at 900px and to one at 370px.

## Elevation & Depth

Depth comes from the photographed-style sculpture, the orbit diagram, and the shift from frost to ice and midnight. Primary actions, document surfaces, and FAQ cards rely on color and outlines. The open compact menu uses a soft lavender shadow (`0 18px 45px #28145b16`). Inside the diagram, the orbit surfaces use `0 22px 24px #10092639` and the circular markers use `0 14px 28px #10092669`.

**The Reading Surface Rule.** Use paper and a single lavender outline for document panels. Give callouts an ice-violet fill.

The sculpture responds to a fine mouse pointer with an offset up to 8px per axis. The orbit geometry changes when a reader presses a step control. Reduced-motion preferences remove the image offset and suppress transition durations.

## Shapes

Hero imagery, the discovery figure, and the large homepage panels use fluid 20–40px corners. Documents use 24px article corners and 16px callout and sidebar corners. Actions and discovery controls are fully rounded. Hairline borders separate navigation, lists, and reading surfaces. Homepage line icons use round caps and joins.

## Components

### Actions

The principal action uses iris fill and white text, a 48px minimum height, and fully rounded ends. The hero and closing download actions grow to 54px. Secondary actions use violet text and a directional icon with a 44px minimum target. Hover deepens the primary fill and lifts it 2px. Visible keyboard focus uses a 3px outline with a 4px offset.

### Public navigation

The 72px sticky header holds the gold heart and wordmark, section links, and the download action. The current link is violet and underlined. The compact menu uses a 46px toggle and 44px minimum link rows. With scripting unavailable, the section links wrap into view.

### Policy navigation and reading callout

The sidebar uses a white field, lavender outline, and shallow-radius link rows. A pale violet fill and deep violet text indicate the current page. Callouts use an ice-violet field with a 1px border. Article links carry an underline.

### Discovery illustration

A dark radial stage holds three tilted rings and circular markers. Discover, Match, and Chat are individually labelled pill buttons with `aria-pressed` state and an updated caption. The selected button uses pale lilac and midnight ink. Focus is champagne gold. The initial illustration and step text remain available with scripting off.

### Hero sculpture

The hero uses a responsive picture of a violet glass heart and a brushed gold loop with a studio shadow. Its frame uses a 1.075 aspect ratio and shifts to 1.24 at 640px. OpenAI ImageGen created the original artwork for this redesign. The source PNG, `exec-1f99d230-3650-4399-ac73-adb9d48f955a.png`, was compressed locally with `cwebp` into `assets/nearby-sculpture.webp` and `assets/nearby-sculpture-640.webp`.

## Do's and Don'ts

### Do

- **Do** use iris for the principal action and underline links within reading content.
- **Do** use a 44px minimum height for primary navigation links and the discovery controls.
- **Do** carry the selected discovery state through the control, illustration, and caption.

### Don't

- **Don't** use card shadows on white policy and FAQ surfaces.
- **Don't** move the sculpture when reduced motion is requested.

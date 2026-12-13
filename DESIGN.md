---
name: gabriel.codes
description: "Brutalist developer portfolio: raw blocks, thick ink borders and huge lettering on concrete, with violet as the only colour."
colors:
  violet-fill: "#a78bfa"
  violet-ink: "#5b21b6"
  violet-tint: "#ede9fe"
  ink: "#0a0a0a"
  concrete: "#e7e6e1"
  concrete-deep: "#d8d7d1"
  sheet-white: "#ffffff"
  graphite: "#2c2c29"
  graphite-mute: "#55554f"
  signal-red: "#c8321f"
typography:
  display:
    fontFamily: "Archivo Black, Arial Black, sans-serif"
    fontSize: "clamp(3.4rem, 15.5vw, 9.25rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Archivo Black, Arial Black, sans-serif"
    fontSize: "clamp(2.4rem, 8.5vw, 5.25rem)"
    fontWeight: 400
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Archivo Black, Arial Black, sans-serif"
    fontSize: "1.6rem"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.025em"
  button:
    fontFamily: "Archivo Black, Arial Black, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    letterSpacing: "-0.01em"
  body-lead:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "clamp(1rem, 2.4vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 700
    letterSpacing: "0.04em"
  arcade:
    fontFamily: "Tiny5, ui-monospace, monospace"
    fontSize: "2.6rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
  pill: "999px"
  circle: "50%"
spacing:
  block-gap: "1rem"
  block-pad: "1.5rem"
  block-pad-lg: "2rem"
  gutter: "1rem"
  gutter-sm: "1.5rem"
  section: "3rem"
  section-md: "4rem"
components:
  button:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.2rem"
    height: "3.25rem"
  button-volt:
    backgroundColor: "{colors.violet-fill}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1.2rem"
    height: "3.25rem"
  nav-pill:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 1rem"
    height: "2.75rem"
  nav-pill-hover:
    backgroundColor: "{colors.violet-tint}"
  nav-pill-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet-white}"
  chip:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.5rem"
  field:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 0.9rem"
  block-sheet:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.block-pad}"
  block-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.none}"
    padding: "{spacing.block-pad}"
  block-accent:
    backgroundColor: "{colors.violet-fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.block-pad}"
  block-hatch:
    backgroundColor: "{colors.concrete-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.block-pad}"
  section-tag:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.65rem"
  stamp:
    backgroundColor: "{colors.violet-fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.35rem 0.75rem"
---

# Design System: gabriel.codes

## Overview

**Creative North Star: "Poured Concrete, Printed Violet"**

The portfolio is built like a brutalist poster wall: a light concrete-grey ground with white, black and violet blocks laid on it, each framed by the same thick ink border. Nothing floats, nothing glows, nothing is rounded except the navigation pills. Hierarchy comes from mass: lettering in Archivo Black capitals is set huge and tight, so the name, the project names and the section titles read in two seconds from across a room or on a phone. Everything else (body, labels, data, buttons' secondary text) is JetBrains Mono, which keeps the developer voice without decoration.

Violet is the only colour in the system. It appears in two strengths with strict jobs: a light violet that fills blocks and is allowed as text only on black, and a dark violet that carries text, links and numbers on light surfaces. Secondary blocks get a diagonal hatch on the deeper concrete instead of a new colour. Depth is never ambient: blocks are flat at rest and only "lift" with a hard offset shadow on hover.

One playful exception is fenced off: the hidden mini-game BUG RUN gets an arcade voice (Tiny5 pixel type, an "Insert coin" button). That voice belongs to BUG RUN only. The system rejects the dark-SaaS glow template and the generic minimal dev portfolio.

**Key Characteristics:**
- Concrete ground, square blocks, 3px ink borders everywhere.
- Huge, tight Archivo Black capitals for lettering; JetBrains Mono for everything else.
- One hue: violet, as fill (light) or as text (dark), never both on light.
- Flat at rest; hard offset shadow only as a hover response.
- Pills only in the header; squares everywhere else.
- Arcade (pixel type) reserved for BUG RUN.

## Colors

A monochrome concrete-and-ink world with a single violet voice in two strengths.

### Primary
- **Violet Fill** (#a78bfa): block fill for the availability block, the primary button, the end node of the ARCH diagram, the number cell of section tags and project data strips, callout circles, text selection and the header's reading-progress bar. As text it appears only on black (the hero name, labels on dark tiles, diagram edge labels), where it reaches 7.3:1.
- **Violet Ink** (#5b21b6): the text form of violet on light surfaces: section and list numbers, link text, icons in lists, the focus outline, the input caret and the focused field border. 7.2:1 on concrete.
- **Violet Tint** (#ede9fe): hover wash for pills, the language switch and link rows. A softer wash (#f5f3ff) backs a focused form field.

### Neutral
- **Concrete** (#e7e6e1): the page ground and the mobile menu ground; also the scrollbar track.
- **Deep Concrete** (#d8d7d1): ground of hatched secondary blocks (BUG RUN, project image wells), under a 1px diagonal line every 15px at 9% ink.
- **Sheet White** (#ffffff): the default block surface, buttons, fields, data-table cells, the header bar.
- **Ink** (#0a0a0a): every border, all primary text on light, and the fill of dark blocks (hero name block, ARCH tile, diagram well). 15.8:1 on concrete.
- **Graphite** (#2c2c29): secondary running text, leads and field labels on light blocks. Data-table keys use a slightly lighter graphite (#3d3d3a).
- **Graphite Mute** (#55554f): placeholders only.

### Signal
- **Signal Red** (#c8321f): form errors only (invalid field border, error box border and text).

### Named Rules
**The One Hue Rule.** Violet is the only colour. Status, emphasis and secondary blocks are expressed with ink, white, concrete or hatch, never with a new hue.

**The Fill-or-Ink Rule.** Light violet is a fill; on light grounds it never carries text. Violet text on concrete or white is always Violet Ink. Light violet text is allowed only on black.

## Typography

**Display Font:** Archivo Black (with Arial Black, sans-serif)
**Body Font:** JetBrains Mono (with ui-monospace, monospace), variable 400–700
**Arcade Font:** Tiny5 (with ui-monospace, monospace), BUG RUN only, never preloaded

**Character:** A heavy grotesque shouting in capitals against a quiet, even monospace. The contrast in weight and width does all the hierarchy work; no italics, no third family in the main flow.

### Hierarchy
- **Display** (400, clamp(3.4rem, 15.5vw, 9.25rem), 0.84, -0.045em, uppercase): the hero name, the availability word, project names (clamp(2.6rem, 9vw, 4rem)), the 404 numeral. Always uppercase, always tight.
- **Headline** (400, clamp(2.4rem, 8.5vw, 5.25rem), 0.88, -0.04em, uppercase, balanced, max 16ch): section titles.
- **Title** (400, 1.6rem, 0.95, -0.025em, uppercase): experience roles, capability titles, form titles (up to 2rem).
- **Button** (400, 17px, -0.01em, uppercase): every button and the header CTA (15px there).
- **Body Lead** (400, clamp(1rem, 2.4vw, 1.125rem), 1.6): section leads in graphite, max ~42rem.
- **Body** (400, 15px, relaxed 1.625): running text, project descriptions, lists (14–14.5px in dense lists); text-wrap pretty.
- **Label** (700, 12px, 0.04em, uppercase): metadata, data strips, section tags, field labels, footer column heads, nav pills (13px). Data-table keys use 11.5px.
- **Arcade** (Tiny5, 400, 2.6rem / 40px, 1): the BUG RUN name and its "Insert coin" buttons (20–22px).

### Named Rules
**The Shout-and-Whisper Rule.** Archivo Black is only ever uppercase and tight (negative tracking); JetBrains Mono carries everything that is read rather than seen. Never set running text in the display face or headlines in the mono.

**The Arcade Fence Rule.** Tiny5 appears only on BUG RUN surfaces (its tile, its annex, its "Insert coin" buttons). Nowhere else.

## Layout

A single centred container (max 1320px) with a 1rem side gutter, 1.5rem from 640px. Sections stack vertically with 3rem of block padding, 4rem from 768px; the contact section closes at 3rem. Inside, content is composed of blocks on a 12-column grid at desktop (hero: 8 + 4; about: 4 + 8) that collapses to one column on phones, with a uniform 1rem gap between neighbouring blocks. Block interiors use 1.5rem padding, 2rem from 640px, up to 2.5rem on large project blocks.

Every section opens with a 3px ink rule across the full container, a headline, an optional lead, and closes its header with a section tag aligned right (name + "02 / 06"). Nothing sits above the headline. Multi-cell blocks (capabilities, footer, experience rows) divide their cells with 3px internal ink rules rather than gaps, so a group reads as one slab.

The header is a fixed white bar (64px tall, 72px reserved) inset by the container and 0.75rem from the top; it hides on scroll down and returns on scroll up. Below 1024px the pill nav collapses into a full-screen concrete index of huge display-face links divided by 3px rules. Distant sections use content-visibility to defer paint. Breakpoints are the stock 640 / 768 / 1024 / 1280px.

## Elevation & Depth

The system is flat. Depth is conveyed by contrast between ink, white, violet and concrete blocks and by the 3px borders that frame them, never by blur. The only shadow vocabulary is a hard, unblurred ink offset that appears as a response to hover, paired with a matching translate so the block appears to lift off the wall.

### Shadow Vocabulary
- **Lift** (`box-shadow: 5px 5px 0 #0a0a0a` with `transform: translate(-3px, -3px)`): buttons on hover. Pressed (`:active`) drops back to flat.
- **Tile lift** (`box-shadow: 6px 6px 0 #0a0a0a` with `transform: translate(-3px, -3px)`): linked hero tiles and the availability block on hover.

### Named Rules
**The Hover-Only Shadow Rule.** Surfaces are flat at rest. A hard ink offset shadow appears only as a hover response, and reduced-motion users get the shadow without the movement.

**The No-Blur Rule.** No blurred, coloured or ambient shadows and no glows.

## Shapes

Square by default: blocks, buttons, fields, chips, data cells, section tags and the stamp have no radius. Every frame is a 3px ink border (2px for chips, pills, small badges and the label tag on project images). The only round forms are deliberate exceptions: header navigation, the language switch, the menu button and the header CTA are full pills; numbered callouts are 1.6rem circles in violet fill with a 2px ink ring. App icons keep their own squircle. Secondary blocks are marked by texture (135° diagonal hatch) rather than shape.

## Components

### Buttons
Heavy, square, shouting slabs that physically lift.
- **Shape:** square (0px), 3px ink border, min height 3.25rem, padding 0.75rem 1.2rem, Archivo Black 17px uppercase, icon after the label with 0.75rem gap.
- **Primary (volt):** Violet Fill ground, ink text. Used for the main action of each context (contact, App Store, send).
- **Ghost:** Sheet White ground, ink text. Secondary actions (CV, view site, copy, bill of materials toggle).
- **Hover / Focus:** translate(-3px, -3px) plus a 5px hard ink shadow over 0.15s; active returns flat; focus shows the global 3px Violet Ink outline offset 3px. The hero CV button scales up (4.5rem tall, 22px text).
- **Header CTA:** the volt button reshaped as a pill (2px border, 2.75rem tall, 15px text).

### Chips
- **Style:** transparent ground, 2px border in the current text colour, JetBrains Mono 11.5px bold uppercase, padding 0.2rem 0.5rem. White on dark tiles, ink on light.
- **State:** static tech tags; no selected state.

### Cards / Containers (Blocks)
- **Corner Style:** square (0px).
- **Background:** Sheet White by default; Ink for hero and ARCH blocks; Violet Fill for availability; hatched Deep Concrete for secondary/annex blocks.
- **Shadow Strategy:** flat; linked tiles use Tile lift on hover (see Elevation).
- **Border:** 3px ink; internal divisions are 3px ink rules.
- **Internal Padding:** 1.5rem, 2rem from 640px.
- **Data strip:** project blocks open with a row of label cells divided by 3px rules: number cell in violet fill, type, status.

### Data Table
Label-and-value cells in a grid sharing 3px ink rules, white cells, padding 0.7rem 0.9rem. Key in 11.5px bold uppercase mono graphite; value in 15px bold ink. Used for the profile, project role/challenge, education and contact facts.

### Inputs / Fields
- **Style:** Sheet White, 3px ink border, square, padding 0.7rem 0.9rem, 16px text, Violet Ink caret. The message area adds faint ruled lines (12% ink) every 1.85rem that scroll with the text. Labels sit above in the label style.
- **Focus:** border turns Violet Ink, ground turns #f5f3ff, plus a 2px Violet Ink outline offset 2px.
- **Error:** border turns Signal Red after user interaction; the error box is a 2px red border on a 6% red wash with red text.

### Navigation
- **Desktop:** a row of pill links inside the white header bar: 2px ink border, JetBrains Mono 13px bold uppercase, each preceded by its section number in Violet Ink at 11px. Hover fills Violet Tint; the section in view inverts to ink with white text and a violet number. A 3px Violet Fill bar along the header's bottom edge fills with reading progress.
- **Mobile:** an ink pill burger opens a full-screen concrete index that wipes down (clip-path, 0.45s): huge display-face links (clamp(2rem, 10vw, 2.75rem)) separated by 3px rules, numbers in Violet Ink, a full-width volt button at the foot.

### Section Tag
The closing mark of every section header: an inline two-cell tag with a 3px ink border, label-style text, the section name on white and "NN / 06" on Violet Fill.

### Stamp
An inline Violet Fill block, 3px ink border, Archivo Black 16px uppercase. Marks a state ("Received" after the form sends).

### ARCH Diagram (signature)
The real ARCH architecture drawn as inline SVG on an ink well: white 2px boxes and edges, the main path (iOS app, API) stroked 3px in Violet Fill, the App Store end node filled violet with ink text, violet junction dots and mono edge labels in violet. Node names in Archivo Black 16px uppercase, sub-lines in mono 11px. Horizontal at 768px and up, vertical on phones. It draws its strokes once on entering the viewport (1.4s, ease-out-quart, staggered 0.1s) and is shown complete without JS or with reduced motion. This is the only entrance animation in the system.

### Arcade Button (BUG RUN)
Ink ground, Violet Fill text, Tiny5 20–22px uppercase, 3px ink border, "Insert coin" label. Hover inverts to violet ground with ink text (or Violet Ink ground with white text on the hero tile). Appears only with JS and only on BUG RUN surfaces.

## Do's and Don'ts

### Do:
- **Do** frame every block, button, field and data cell with a 3px ink border (2px for chips and pills).
- **Do** set lettering in Archivo Black uppercase with negative tracking (-0.045em display, -0.04em headline) and tight leading (0.84–0.95).
- **Do** use Violet Fill (#a78bfa) as a fill, and as text only on ink; use Violet Ink (#5b21b6) for any violet text on concrete or white.
- **Do** close each section header with the section tag (name + "NN / 06") and open it with a full-width 3px ink rule.
- **Do** mark secondary blocks with the diagonal hatch on Deep Concrete instead of a new colour.
- **Do** keep blocks flat at rest and lift them on hover with a hard ink offset (translate -3px plus 5–6px shadow), removing the movement under reduced motion.
- **Do** keep text contrast at WCAG AA or better; the documented pairs are ink/concrete 15.8:1, violet fill on ink 7.3:1, Violet Ink on concrete 7.2:1.

### Don't:
- **Don't** introduce a second hue, gradient or glow; the system has one colour.
- **Don't** set light violet text on concrete or white.
- **Don't** round blocks, buttons, fields or chips; pills belong to the header only.
- **Don't** use blurred or ambient shadows, or show an offset shadow at rest.
- **Don't** place a label, kicker or eyebrow above a section headline; the section tag closes the header instead.
- **Don't** use Tiny5 or the "Insert coin" arcade voice outside BUG RUN.
- **Don't** add entrance animations to text or blocks; the ARCH diagram draw is the only one.

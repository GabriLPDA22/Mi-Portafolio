---
name: gabriel.codes
description: "Plano técnico: the portfolio as an engineer's dark blueprint drawing set, every sheet documenting something he built."
colors:
  blueprint-lilac: "#a99af0"
  blueprint-lilac-hover: "#c4b8f7"
  revision-coral: "#ff8a7a"
  blueprint-ink: "#ece8f8"
  blueprint-night: "#120d24"
  sheet-violet: "#1a1433"
typography:
  display:
    fontFamily: "Archivo Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(4.4rem, 22vw, 8.6rem)"
    fontWeight: 750
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Archivo Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(2.3rem, 8vw, 4.5rem)"
    fontWeight: 720
    lineHeight: 0.92
    letterSpacing: "-0.005em"
  title:
    fontFamily: "Archivo Condensed, Arial Narrow, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1
  body-lead:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "clamp(1rem, 2.4vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Geist, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11.5px"
    fontWeight: 500
    letterSpacing: "0.06em"
  button:
    fontFamily: "Archivo Condensed, Arial Narrow, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  full: "50%"
spacing:
  gutter-sm: "16px"
  gutter-md: "24px"
  gutter-lg: "32px"
  section-sm: "56px"
  section-md: "72px"
  container-max: "1240px"
  header: "64px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint-lilac}"
    textColor: "{colors.blueprint-night}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-lilac-hover}"
  button-ghost:
    backgroundColor: "{colors.sheet-violet}"
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
    height: "48px"
  button-ghost-hover:
    backgroundColor: "{colors.blueprint-ink}"
    textColor: "{colors.blueprint-night}"
  chip:
    backgroundColor: "{colors.sheet-violet}"
    textColor: "{colors.blueprint-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.5rem"
  sheet:
    backgroundColor: "{colors.sheet-violet}"
    rounded: "{rounded.none}"
    padding: "24px"
  callout:
    backgroundColor: "{colors.sheet-violet}"
    textColor: "{colors.blueprint-lilac}"
    rounded: "{rounded.full}"
    size: "24px"
  stamp:
    textColor: "{colors.revision-coral}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0.3rem 0.7rem"
  field:
    backgroundColor: "transparent"
    textColor: "{colors.blueprint-ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.1rem 0.6rem"
  nav-link-active:
    backgroundColor: "{colors.blueprint-ink}"
    textColor: "{colors.blueprint-night}"
---

# Design System: gabriel.codes

## Overview

**Creative North Star: "The Blueprint Drawing Set"**

The site is a bound set of engineering drawings printed as a classic dark blueprint: near-black violet paper ruled with a lilac measuring grid, every line, frame, dimension and callout in one blueprint lilac, text in a deep near-white ink, and a single coral-ink revision stamp. Each home-page section is a numbered sheet (01 / 06 to 06 / 06) and opens like one: a ruled cut line, a lettered title, and a small title-block cell carrying the sheet name and number. The work is drawn, not decorated: the hero figure is the real architecture of a shipped product, plotted as line work.

Density is that of a drawing, not of a marketing page: hairline frames, tabular data cells, mono annotations at small size, and generous paper between sheets. Personality comes from the drawing conventions themselves (crop marks, numbered callouts, revision letters, dimension lines, a symmetry-axis view box), never from effects. The system replaced a dark "violet glow" theme and rejects everything that theme carried: glow, gradient text, glass, rounded bento cards. The paper is dark because a blueprint is, not because SaaS pages are.

Motion is one owned gesture: line work plots itself once, like a pen plotter; everything else is simply there, visible from the first paint. Reduced motion shows the finished drawing immediately.

**Key Characteristics:**
- Dark only: near-black violet paper with a two-level CSS drawing grid (16px minor, 80px major); no light mode (the owner rejected the light version).
- One stroke colour (blueprint lilac) for all line work, links, active marks and primary actions.
- Square corners everywhere; the only circles are callout numbers and connection dots.
- Condensed engineering capitals for titles, Geist for reading, Geist Mono for annotations and data.
- Flat paper: depth is drawn with frames and crop marks, not shadows.
- Coral appears only as the revision stamp and error ink.

## Colors

A monochrome blueprint print: one lilac for line work, one near-white for ink, two near-black violet papers, and a single coral reserved for the stamp.

### Primary
- **Blueprint Lilac** (`blueprint-lilac`): the stroke of the whole drawing. Figure lines, dimension dots, callout circles, sheet numbers in the nav, link underlines (at 45% alpha), the reading-progress rule under the header, focus outlines, text selection, scrollbar thumb, and the fill of primary buttons and the App Store terminal box in the hero figure. It is also the brand hue required by PRODUCT.md. Contrast on the paper is 7.7:1, so it is safe for small mono text.
- **Deep Blueprint Lilac** (`blueprint-lilac-hover`): hover state of primary buttons only.

### Tertiary
- **Revision Coral** (`revision-coral`): the coral-ink stamp (AVAILABLE in the hero, RECEIVED on form success), invalid-field underlines and the form error box (2px border, coral at 6% fill). 8.3:1 on paper.

### Neutral
- **Blueprint Ink** (`blueprint-ink`): all text and the ghost button outline, at full strength for titles and values, stepped down by alpha for reading tiers: 86% lead, 85/80% body, 75% secondary, 78% labels and inactive nav. Never below 65% for anything a reader must read (65% holds 5:1). Also the active-sheet fill in the desktop nav and the mobile menu button.
- **Blueprint Night** (`blueprint-night`): the page background beneath the grid, the header bar (at 94% opacity), the mobile menu, and the text colour on violet/ink fills.
- **Sheet Violet** (`sheet-violet`): the surface of every framed sheet, title-block cell, chip, ghost button and figure box; one step brighter than the paper so a sheet reads as laid on top of it.
- **Rules** (ink at 14% and 32% alpha, defined as `--rule` and `--rule-strong`): hairline separators and sheet frames. Within sheets, internal dividers use ink at 20 to 30%.
- **Grid** (blueprint lilac at 6% minor and 13% major): the drawing grid on the body; project view boxes use a denser 24px grid at 12%.

### Named Rules
**The One Stroke Rule.** All line work, in every figure, frame accent, callout and active mark, is Blueprint Lilac. A second stroke hue does not exist in this world.

**The Coral Ink Rule.** Revision Coral is the stamp and the error, nothing else. It never decorates, never fills a button, never colours a heading.

**The Flat Ink Rule.** Text colour is flat ink or flat violet. No gradients on text, ever (the legacy `.text-metal` and `.text-gold` helpers are flattened to ink and violet for this reason).

## Typography

**Display Font:** Archivo Condensed (fixed instance, width 72, weights 500 to 800), falling back to Arial Narrow
**Body Font:** Geist (variable 100 to 900), falling back to system-ui
**Label/Mono Font:** Geist Mono (400 to 600), falling back to ui-monospace

All three are self-hosted through Astro's font API. Tiny5 (pixel) is declared but used only by the hidden BUG RUN game and its annex title; it is not part of the reading system.

**Character:** Condensed capitals letter the drawing like a draughtsman's title block; Geist reads plainly and quietly; Geist Mono carries every dimension, sheet number, label and data key, so annotation and content are always distinguishable at a glance.

### Hierarchy
- **Display** (750, clamp(4.4rem, 22vw, 8.6rem), 0.88, uppercase): the hero name only. Project titles reuse the display style at clamp(2.6rem, 9vw, 4rem); the footer sign-off at clamp(2.2rem, 6vw, 3rem).
- **Headline** (720, clamp(2.3rem, 8vw, 4.5rem), 0.92, uppercase, balanced, max 18ch): section (sheet) titles.
- **Title** (700, 1.55rem base, 1, uppercase): card and row titles; set larger in place (1.7rem experience roles, 1.75rem capability cells, 2rem the form title).
- **Body lead** (400, clamp(1rem, 2.4vw, 1.125rem), 1.6, ink 86%): section leads and the hero lead, max about 42rem.
- **Body** (400, 15px, 1.625): descriptions and paragraphs; list items at 14.5px; max line length 65 to 70ch (max-w-2xl / 68ch).
- **Data value** (Geist 600, 14.5px): the value half of a title-block cell.
- **Label** (Geist Mono 500, 11.5px, 0.06em, uppercase): annotations, figure captions, sheet numbers, data keys (keys use 0.08em), status strips, form labels.
- **Button** (Archivo Condensed 700, 16px, 0.04em, uppercase): buttons and desktop nav links (15px in the nav).

### Named Rules
**The Lettering Rule.** Condensed capitals are for lettering a sheet (names, titles, buttons, nav). Anything a reader must read as sentences is Geist in sentence case.

**The Annotation Rule.** Mono uppercase is for data about the drawing (numbers, dates, places, keys, captions). It labels content beside or below it; it never sits above a title as a kicker. Sheet titles have nothing above them but the cut line.

## Layout

A single centred column (max 1240px) with side gutters of 16px on phones, 24px from 640px and 32px from 1024px. Sections are sheets stacked vertically with 56px block padding (72px from 768px). The fixed header is 64px tall; anchor scrolling is offset by 88px.

Each sheet opens with the section head: a 1.5px ink rule, 32 to 40px of air, the headline, optional lead, then a closing row with a hairline underline and the sheet-number cell flush right. Content below starts 48 to 56px later.

Inside sheets the grid is 12 columns on desktop (hero 5 + 7, about 4 + 8) or asymmetric two-column splits (projects 0.9fr / 1.1fr, contact 0.85fr / 1.15fr, experience a fixed 13rem data column plus content). Everything collapses to one column on phones, with the drawing below the text in the hero. Sheet interiors pad 24px on phones, 32px from 640px, 40px for project text on desktop. Breakpoints are Tailwind's defaults: 640, 768, 1024, 1280px.

The hero closes its viewport with a full-width title-block strip (2 columns on phones, 5 from 640px). Far sections use `content-visibility: auto` so phones skip painting them.

## Elevation & Depth

The paper is flat. Depth is drawn, not lit: a sheet sits on the page because it is one step whiter, framed by a 1px rule, and pinned by violet crop marks at two opposite corners. Nested hierarchy uses ruled cells (title blocks, revision rows) rather than raised layers.

### Shadow Vocabulary
- **Floating control** (`box-shadow: 0 8px 20px -10px rgba(26,20,48,.6)`): only the scroll-to-top and phone floating CTA buttons, which genuinely float over the page.
- **Stamp double rule** (`box-shadow: inset 0 0 0 2px var(--paper), inset 0 0 0 3px rgba(194,58,46,.55)`): an inset second rule that makes the stamp read as a rubber stamp impression; not an elevation.

### Named Rules
**The Drawn Depth Rule.** Sheets, cards and panels never cast shadows. If something needs to stand apart, frame it, crop-mark it, or rule it off.

**The No Glow Rule.** No blur, glow, backdrop-filter or coloured shadow anywhere in the reading surface.

## Shapes

Square corners throughout: sheets, buttons, chips, fields, title-block cells, nav cells and figure boxes are all 0 radius. Borders are hairlines: 1px rules at ink 14 to 32%, 1.5px for buttons, the section cut line and the textarea frame, 2px for the stamp and the error box.

Recurring drawing geometry:
- **Crop marks:** 14px violet L-brackets, 1.5px, offset 7px outside the top-left and bottom-right corners of a framed sheet.
- **Callouts:** 24px circles with a 1.5px violet stroke and a mono number; the only circles besides 3px connection dots.
- **Dimension lines:** 1px ink line with oblique ticks and a mono uppercase label that cuts the line (paper-coloured stroke behind the text).
- **Centre axes:** dash-dot violet lines crossing project view boxes, like symmetry axes.
- **Bullet ticks:** a 12px violet hairline instead of a dot in revision lists.

The one rounded shape is content, not system: the ARCH app icon keeps its own iOS squircle (22%).

## Components

### Buttons
Rectangles of line, lettered like a title block; confident and plain.
- **Shape:** square (0 radius), 1.5px border, min height 48px (40 to 44px compact variants in the header and contact card).
- **Primary (volt):** Blueprint Lilac fill and border, blueprint-night text, Archivo 700 16px uppercase, 0.7rem by 1.1rem padding, 12px gap to a trailing 16px arrow icon. Used for the CV download, contact CTA, App Store link and form submit.
- **Ghost:** sheet-violet fill, ink border and text. Hover inverts to an ink fill with paper text.
- **Hover / Focus:** colour transitions 0.25s ease; the trailing icon nudges 2px up and right on a 0.4s expo-out curve. Focus is the global 2px violet outline offset 3px.
- On phones, full-width buttons justify label and icon to opposite ends.

### Chips
- **Style:** sheet-violet, 1px rule-strong border, Geist Mono 500 11.5px in ink 80%, 0.2rem by 0.5rem padding, square. Technology lists only; never interactive.

### Sheets / Containers
- **Corner Style:** square.
- **Background:** sheet violet on the gridded paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px rule-strong frame, plus crop marks on primary sheets.
- **Internal Padding:** 24 / 32 / 40px by breakpoint; data strips and title blocks run edge to edge inside the frame.

### Title Block (cajetín)
A ruled grid of cells, each a mono uppercase key (11.5px, 0.08em, ink 78%) over a Geist 600 14.5px value, cells padded 0.6rem by 0.8rem. Used for the hero strip, project role and challenge, education, about facts and contact availability. The section head's sheet-number cell is its compact form: two inline mono cells, the number in full ink at 600.

### Callouts and Stamp
- **Callout:** numbered violet circle for project features and the about highlights.
- **Stamp:** Revision Coral 2px frame with an inset double rule, Archivo 750 15px uppercase at 0.06em, rotated -3deg. Exactly one per view: AVAILABLE in the hero, RECEIVED after a sent form.

### Inputs / Fields
- **Style:** lines of a technical form, not boxes: no fill, square, a 1.5px ink baseline at 55% alpha, 16px Geist text. The textarea is fully framed and ruled with faint violet lines that track each text line.
- **Focus:** baseline turns Blueprint Lilac with a 5% violet wash, plus the 2px violet focus-visible outline.
- **Error:** `:user-invalid` turns the baseline Revision Coral; the form error is a coral 2px box with a 6% coral wash and an alert icon. Labels are mono uppercase above each field.

### Navigation
- **Desktop:** a row of ruled cells in the header, each a 10.5px mono violet sheet number and a 15px Archivo 700 uppercase label in ink 78%. Hover adds a 6% violet wash; the sheet in view is marked active with an ink fill, paper text and a pale violet number.
- **Header bar:** paper at 94% with a rule-strong bottom border; hides on scroll down, returns on scroll up (0.5s expo-out); a 2px violet rule along its bottom edge fills with reading progress. Language switch is a 44px mono cell (current locale in full ink).
- **Mobile:** a 44px ink square menu button with a two-line burger that crosses; the menu is a full-screen gridded paper "sheet index" that wipes down by clip-path (0.6s), with large condensed links ruled off and staggered in at 50ms.

### Architecture Figure (signature)
The hero's Fig. 1: the real ARCH system drawn as inline SVG line work inside a cropped sheet. Nodes are square boxes (ink 1.25px stroke on sheet violet; main path in 2.25px violet; the release endpoint filled violet), titled in Archivo 17px caps with mono 11px subtitles; edges are 1.5px violet with mono protocol labels and 3px junction dots; WebSocket is dashed. A dimension line spans "From the API to the App Store". Two layouts: horizontal from 768px, vertical chain with a service bus on phones. On load the edges and boxes plot themselves once (stroke-dashoffset, 1.6s quart-out, 0.12s stagger) and labels fade in after.

### Project Sheet (signature)
A cropped sheet per project: a mono data strip on top (number 02.n in violet, type, a violet square status mark), then a view box (denser grid with dash-dot centre axes, real product image) beside the text column (display title, subtitle, role and challenge title block, numbered callout features, chips, one action button).

## Do's and Don'ts

### Do:
- **Do** draw every new figure, diagram or illustration as Blueprint Lilac line work on sheet violet, with mono labels and square nodes.
- **Do** open every new section with the section head: ink cut line, headline, closing row with the sheet-number cell; update the sheet total.
- **Do** frame grouped content as a sheet (1px rule-strong, sheet violet) and give primary sheets crop marks.
- **Do** put data in title-block cells (mono key over Geist value) rather than in prose or pills.
- **Do** keep anything a reader must read at ink 65% or stronger (it holds 5:1 on paper), and touch targets at 44px minimum on phones.
- **Do** honour `prefers-reduced-motion`: drawings appear complete and the menu wipe is removed.

### Don't:
- **Don't** round corners on sheets, buttons, chips or fields; the only circles are callouts and connection dots.
- **Don't** use glow, blur, gradient text, glass or coloured shadows; this world replaced the old glow theme on purpose. The dark paper is a blueprint, not a SaaS surface.
- **Don't** use Revision Coral for anything but the stamp and errors, and never show more than one stamp per view.
- **Don't** introduce a second accent hue; status, emphasis and selection all use Blueprint Lilac or ink.
- **Don't** place mono labels above titles as kickers or eyebrows; annotations sit beside or below what they describe.
- **Don't** add a second signature motion; the plotter draw is the only owned gesture.

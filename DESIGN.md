---
name: gabriel.codes
description: "Prospecto: the portfolio as a Spanish medicine package leaflet. One white printed sheet on a lilac-grey counter, black text and a single violet spot ink."
colors:
  spot-violet: "#6d28d9"
  spot-violet-deep: "#5b21b6"
  violet-tint: "#ede9fe"
  violet-wash: "#f5f3ff"
  violet-pale: "#ddd6fe"
  arcade-violet: "#a78bfa"
  ink: "#16151a"
  ink-body: "#2b2a31"
  ink-lead: "#34323b"
  mute: "#55535e"
  sheet: "#ffffff"
  counter: "#dddbe5"
  hairline: "rgba(22, 21, 26, 0.16)"
  alert-red: "#b42318"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 13vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.85rem, 5.2vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  subtitle:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 3.4vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.25
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 2.2vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"tnum\" 1"
  button:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16.5px"
    fontWeight: 700
    lineHeight: 1.55
    letterSpacing: "-0.005em"
  label:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.55
    letterSpacing: "0em"
  table-key:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  table-value:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.55
  pixel:
    fontFamily: "Tiny5, ui-monospace, monospace"
    fontSize: "clamp(2.6rem, 9vw, 3.4rem)"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
spacing:
  counter-gutter-phone: "8px"
  counter-gutter: "16px"
  counter-gutter-sm: "24px"
  sheet-pad: "20px"
  sheet-pad-sm: "40px"
  sheet-pad-lg: "56px"
  section-block: "48px"
  section-block-md: "64px"
  crease: "36px"
  header: "64px"
  container-max: "1240px"
components:
  button-primary:
    backgroundColor: "{colors.spot-violet}"
    textColor: "{colors.sheet}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "11.2px 20px"
    height: "49.6px"
  button-primary-hover:
    backgroundColor: "{colors.spot-violet-deep}"
    textColor: "{colors.sheet}"
  button-ghost:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "11.2px 20px"
    height: "49.6px"
  button-ghost-hover:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.ink}"
  warn-box:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "24px"
  ink-panel:
    backgroundColor: "{colors.spot-violet}"
    textColor: "{colors.sheet}"
    rounded: "{rounded.none}"
    padding: "40px"
  form-sheet:
    backgroundColor: "{colors.violet-wash}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  field:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 14.4px"
  bug-run-cartridge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
    typography: "{typography.pixel}"
    rounded: "{rounded.none}"
    padding: "28px"
  bug-run-coin:
    backgroundColor: "{colors.arcade-violet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "9.6px 19.2px"
    height: "48px"
  bug-run-coin-hover:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
---

# Design System: gabriel.codes

## Overview

**Creative North Star: "The Package Leaflet"**

The site is a Spanish medicine package leaflet ("prospecto: información para el reclutador"). Every Spanish reader already knows how to read one: a product name set big, the active ingredients, a boxed warning, numbered sections with a contents list, composition tables, single-ink figures, Braille on the box and a barcode at the foot. The system borrows that grammar wholesale, so the page structure reads instantly, the joke lands once in the titles and section names, and the facts underneath stay dry and serious.

Physically it is one thin white sheet lying on a cool lilac-grey counter. The sheet carries black text and exactly one spot ink, a deep violet, used for section numerals, the index panel, the primary action and links. A pale violet tint is allowed only as a fill. The sheet was folded like an accordion, so each section starts at a soft fold crease instead of a card edge. Everything is square-cornered, ruled with hairlines and 2px ink boxes, and set in one hyperlegible family. Density is that of printed small print: generous measure control (68ch), tight headings, plenty of ruled rows.

The one deliberate break is BUG RUN, the hidden mini-game, which lives in a black cartridge block with a pixel face and a brighter arcade violet. It is the "side effect" of the leaflet and the only place that is allowed to look like a game.

**Key Characteristics:**
- One white sheet on a lilac-grey counter; one violet spot ink; black text.
- Numbered sections in violet, sentence-case bold titles, nothing above the title.
- Fold creases between sections; square rules, hairlines and 2px ink boxes.
- One type family (Atkinson Hyperlegible Next) plus its mono for codes and figures.
- Real print artefacts: Braille dots, a valid Code 128 barcode, "Fig. N" single-ink diagrams.
- Light only, flat at rest; the paper sheet is the only thing with a shadow.

## Colors

A cool, nearly achromatic paper-and-ink palette with a single violet spot ink and its tints.

### Primary
- **Spot Violet** (spot-violet): the one ink. Section numerals ("2."), the role line under the name, the index panel ground, primary buttons, links, the active nav underline, the reading-progress line, the focus ring, diagram main-path strokes and the filled destination node. 7.1:1 against the white sheet in both directions, so it works as text on white and as a ground under white text.
- **Deep Violet** (spot-violet-deep): hover state of the primary button only (9:1 with white).

### Secondary
- **Violet Tint** (violet-tint): the hover fill family and the light-on-violet secondary line in the index panel ("En Zaragoza o en remoto", 6:1 on violet).
- **Violet Wash** (violet-wash): the lightest fill. Ghost-button hover, the contact form sheet ground, screenshot wells and the main-path boxes in figures.
- **Violet Pale** (violet-pale): text selection, index numerals on the violet panel (5.1:1) and secondary text in the BUG RUN cartridge (13:1 on ink).

### Tertiary
- **Arcade Violet** (arcade-violet): BUG RUN only, plus the embossed Braille dots. It sits on ink (6.7:1) as the coin button and inside the game canvas. On white it reads at only 2.7:1, so it never appears as text on the sheet.

### Neutral
- **Ink** (ink): headings, body emphasis, 2px box rules, the barcode, diagram outlines, and the cartridge ground. 18.2:1 on white, 13.3:1 on the counter.
- **Ink Body** (ink-body): running prose and bullet text on the sheet (14.2:1).
- **Ink Lead** (ink-lead): section lead paragraphs and the stack line (12.6:1).
- **Mute** (mute): secondary text, table keys, figure captions, locations, handles. 7.5:1 on white, 5.5:1 on the counter.
- **Sheet** (sheet): the leaflet paper, buttons, fields, the header strip (at 97% opacity).
- **Counter** (counter): page ground behind the sheet, the footer small print area, theme-color and scrollbar track.
- **Hairline** (hairline): table row rules, list dividers, the header bottom edge, figure caption rule.
- **Alert Red** (alert-red): form validation only: invalid-field border and the error notice (2px border, 6% red fill, red text at 6.6:1 on white).

### Named Rules
**The One Spot Ink Rule.** Violet is the only ink besides black. No second accent hue appears on the leaflet; tints of the same violet are fills, never a second voice.

**The Tint Is Not Ink Rule.** Violet tint, wash and pale are grounds and light-on-violet text only. They are never body text on white.

**The Arcade Quarantine Rule.** Arcade Violet belongs to BUG RUN (and the Braille emboss). It is never used as text or a fill on the white sheet.

## Typography

**Display Font:** Atkinson Hyperlegible Next (variable, weights 400 to 800), with system-ui fallback
**Body Font:** Atkinson Hyperlegible Next
**Label/Mono Font:** Atkinson Hyperlegible Mono (400 to 700), with ui-monospace fallback
**Game Font:** Tiny5, BUG RUN only (declared, not preloaded)

**Character:** One accessibility-first grotesque does everything, from the huge name to the small print, the way a real leaflet uses one face in several weights. The mono sibling marks anything that is a code rather than prose: figure captions, years, handles, edge labels, the barcode legend. Figures are tabular across the whole page.

### Hierarchy
- **Display** (800, clamp(3.25rem, 13vw, 6rem), line-height 0.92, -0.035em): the product name in the hero, the 404 numeral, legal page titles at a smaller clamp.
- **Headline** (800, clamp(1.85rem, 5.2vw, 3.1rem), 1.04, -0.03em, balanced, max 25ch): numbered section titles, the numeral in Spot Violet.
- **Title** (800, 1.4rem, 1.15, -0.015em): sub-sections ("2.1 ARCH"), experience roles, form title; enlarged per use up to 2.1rem.
- **Subtitle** (700, clamp(1.25rem, 3.4vw, 1.6rem)): the violet role line under the display name; project subtitles at 15 to 17px.
- **Lead** (400, clamp(1.05rem, 2.2vw, 1.2rem), 1.6, Ink Lead, max 60ch): the paragraph under a section title.
- **Body** (400, 16.5px, 1.65, Ink Body, max 68ch): leaflet prose; base body is 16px / 1.55. Bold (700) is used for in-text keys ("Mi papel:").
- **Label** (Mono 500, 13px, no tracking): figure captions, codes, handles, chip-like stack lines joined by middle dots, diagram edge labels (700).
- **Table key / value** (14px 400 Mute / 16px 700 Ink): the composition table.
- **Pixel** (Tiny5 400, clamp(2.6rem, 9vw, 3.4rem)): the BUG RUN name and its coin buttons.

### Named Rules
**The Sentence Case Rule.** Headings, buttons and labels are sentence case. There are no uppercase tracked kickers or eyebrows; nothing sits above a section title, and the lead goes underneath.

**The Mono Means Code Rule.** Atkinson Hyperlegible Mono is for codes, figures, years, captions and handles only, never for prose or headings.

**The Tiny5 Quarantine Rule.** The pixel face appears only on BUG RUN surfaces: the cartridge, the coin buttons and the game overlay.

## Layout

A centred counter column (max 1240px) holds one continuous white sheet. The counter gutter is 16px (24px from 640px), shrinking to 8px on phones so the sheet runs nearly edge to edge; inside the sheet the text margin is 20px, 40px from 640px and 56px from 1024px. Sections stack vertically inside the sheet with 48px/56px block padding (64px/72px from 768px), separated by a 36px fold crease. The fixed header is 64px tall, aligned to the same column, and hides on scroll down; anchors use an 84px scroll padding.

The desktop grid is 12 columns from 1024px, split 7/5: the hero has the title and warning box in 7 and the violet index panel in 5; section bodies put prose in 7 and the figure, photo or cartridge in 5, or 5/7 when a diagram leads (the ARCH figure is sticky at 96px). Experience rows use a fixed 11rem date column beside a 68ch text column. Everything collapses to one column below 1024px (two-up web cards from 768px). Breakpoints are 640, 768 and 1024px. Below 1024px the header index becomes a full-screen sheet that wipes down; on phones a floating "Contactar" primary button and a square back-to-top button appear. Interactive targets are at least 44px tall.

## Elevation & Depth

Flat, printed. The only lifted object is the leaflet sheet itself, which casts the soft two-layer shadow of paper on a counter; the header strip carries a 1px hairline shadow. Everything else on the sheet is ink: depth comes from 2px ink boxes, hairline rules, the violet panel and the fold crease (a gradient dip with a 1px centre line). The Braille dots get a 1px light-and-dark emboss.

### Shadow Vocabulary
- **Paper on counter** (`box-shadow: 0 1px 2px rgba(22,21,26,0.08), 0 18px 48px -20px rgba(44,30,90,0.28)`): the leaflet sheet on home, legal and 404 pages.
- **Header strip** (`box-shadow: 0 1px 2px rgba(22,21,26,0.06)`): the fixed header bar.
- **Braille emboss** (`filter: drop-shadow(0 -1px 0 rgba(255,255,255,0.35)) drop-shadow(0 1px 0 rgba(46,16,101,0.55))`): Braille dots on the violet panel.

### Named Rules
**The One Sheet Rule.** Only the paper sheet casts a shadow. Buttons, boxes, panels and fields are flat print and never lift.

## Shapes

Square everywhere: every box, button, field, panel and table has 0 radius. Edges are drawn as rules, in three weights: 2px ink (warning box, buttons, top rule of tables and lists, section dividers), 1.5px ink (form sheet, fields, figure boxes, small coin button) and 1px hairline (row separators). Bullets are 10 by 2px dashes, in ink inside the warning box and in Spot Violet in section lists. The only circles are print artefacts: Braille dots, diagram junction dots and the pulsing availability dot.

## Components

### Buttons
Printed rectangles: flat, square, bold, an icon that nudges 3px along its arrow on hover.
- **Shape:** square (0), 2px border, minimum height 3.1rem (44 to 48px in compact header, contact and floating uses).
- **Primary:** Spot Violet ground and border, white text, 700 at 16.5px, padding 0.7rem 1.25rem, arrow icon at the end; full width with space-between on phones.
- **Hover / Focus:** primary deepens to Deep Violet; ghost fills with Violet Wash; 0.18s colour transitions. Focus is the global 3px violet outline at 3px offset.
- **Ghost:** white ground, 2px ink border, ink text. Used for the secondary action beside a primary one (Escribirme, CV in experience, Copy email, legal and 404).

### Chips
Not used as boxed tags. Technology lists render as one mono label line joined by middle dots ("Astro · Tailwind · TypeScript"), in Mute.

### Warning Box
The leaflet's boxed warning: white, 2px ink border, 20 to 24px padding. A bold warning sentence, ink-dash bullets at 15.5px, then the primary and ghost actions side by side (stacked on phones). It holds the page's two main actions.

### Leaflet Index Panel
A full-bleed Spot Violet panel in the hero, white text. Braille of the name at top, a pulsing white availability dot with a bold line and a violet-tint location line, then "Contenido del prospecto": a numbered list ruled with white hairlines (40% top, 25% rows), mono numerals in Violet Pale, 16.5px semibold titles, an arrow that slides on hover and an underline on the title. The same five sections drive the header nav, mobile index and section heads.

### Section Head and Crease
Each section opens on a fold crease, then a Headline with its Spot Violet numeral ("3. Antes de empezar: experiencia"), then an optional lead. Sub-sections use Title with a decimal numeral ("2.1").

### Composition Table
A definition list with a 2px ink top rule and hairline rows (11px block padding): key in 14px Mute, value in 16px bold Ink, stacked or in a two-column row. Used for ARCH composition, photo facts and contact "posología".

### Figures
Single-ink technical plates captioned below in mono Mute as "Fig. N · title" above a hairline. The architecture figure: white boxes with 1.5px ink outlines, the main path in Violet Wash with a 2.5px violet stroke, the destination node filled violet with white text, 1.5px ink connectors (dashed 6/5 for WebSocket), violet junction dots, violet mono edge labels, and a Mute dimension line with its mono legend. Horizontal and vertical versions swap at 768px. Strokes draw on once when scrolled into view (1.4s, quart ease) and appear complete without JS or with reduced motion. The portrait is a one-ink print: greyscale photo multiplied over light violet.

### Braille and Barcode
Real six-dot Braille of the name, decorative and hidden from assistive tech, in Arcade Violet with the emboss shadow. The footer carries a valid Code 128 B barcode of the domain (1.5px module, 54px tall, ink bars with crisp edges) on a white label, the domain spelled underneath in mono with wide spacing.

### Inputs / Fields
- **Style:** white, 1.5px ink border, square, 12 by 14px padding, 16px text; placeholders in a soft grey; the textarea is lined like ruled paper (1.85rem rows with faint ink lines). Fields sit on a Violet Wash form sheet with a 1.5px ink border and a 2px ink rule under the form title. Labels are 15px bold ink above the field.
- **Focus:** border turns Spot Violet with a 1px violet ring, plus a 2px violet outline at 2px offset for keyboard focus.
- **Error / Disabled:** invalid fields take an Alert Red border; the error notice is a 2px red box on a 6% red fill. The disabled submit drops to 60% opacity. The success state is a violet outlined "Recibido" stamp.

### Navigation
A white strip (97% opaque) with the wordmark (logo plus "gabriel.codes" at 18px 800, the dot in violet), the numbered index (mono violet numeral plus 15px semibold label), the language switch in mono, and a compact primary CV button. Hover turns links violet; the section in view gets violet text and a 2px violet underline; a 2px violet line along the bottom shows reading progress. Below 1024px a square 2px ink burger opens a full-screen white index that wipes down, with 800-weight numbered links and a full-width CV button.

### BUG RUN Cartridge
The only dark, game-like object: an Ink block in the side-effects section with the name in Tiny5 in white, a Violet Pale subtitle, and an "Insert coin" button in Arcade Violet with ink Tiny5 text that turns white on hover. Elsewhere the coin entry is a small white button with a 1.5px ink border and Tiny5 label that turns violet on hover.

## Do's and Don'ts

### Do:
- **Do** start every section on a fold crease with a Spot Violet numeral and a bold sentence-case title; put the lead underneath.
- **Do** keep the leaflet to black, white and one violet: Spot Violet for numerals, links, the index panel and the primary action; tints only as fills.
- **Do** draw structure with rules: 2px ink for boxes and table tops, 1.5px for fields and figure boxes, hairlines for rows.
- **Do** set codes, years, handles, edge labels and "Fig. N · title" captions in Atkinson Hyperlegible Mono at 13px.
- **Do** draw diagrams as single-ink plates: ink outlines, the main path in violet, the destination filled violet, captions below.
- **Do** pair one primary violet button with one ghost button at most per group, both square with a trailing arrow.
- **Do** keep targets at least 44px tall, honour reduced motion (no draw-on, no pulse, no smooth scroll) and keep everything visible without JS.

### Don't:
- **Don't** put kickers, eyebrows or uppercase tracked labels above titles.
- **Don't** round corners on boxes, buttons, fields or panels; the only circles are Braille, junction dots and the availability dot.
- **Don't** add shadows to buttons, boxes, panels or fields; only the paper sheet casts one.
- **Don't** introduce a second accent hue or use violet tints as text on white.
- **Don't** use Tiny5 or Arcade Violet outside BUG RUN (the Braille emboss is the one Arcade Violet exception).
- **Don't** set prose or headings in the mono face.
- **Don't** add a dark theme; the leaflet is light only.

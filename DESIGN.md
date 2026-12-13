---
name: gabriel.codes
description: "Noche y lima: a loud, friendly sticker-board portfolio. Near-black violet night, electric lime for every action, lilac and white colour cards, very bold Bricolage Grotesque."
colors:
  night: "#120a24"
  night-2: "#1c1236"
  night-3: "#2a1d4d"
  lime: "#d4ff3a"
  lime-shadow: "#8fb300"
  lilac: "#c4b5fd"
  violet: "#7c3aed"
  ink: "#f6f2ff"
  mute: "#b7abd6"
  wordmark: "#7a68c8"
  alert: "#ff9b8f"
  hairline: "rgba(246, 242, 255, 0.14)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(3.3rem, 9.6vw, 8.2rem)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.055em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 8.5vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.9
    letterSpacing: "-0.05em"
  title:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.5
  pixel:
    fontFamily: "Tiny5, ui-monospace, monospace"
    fontWeight: 400
rounded:
  card: "32px"
  sticker: "999px"
  button: "16px"
  field: "14px"
---

# Design System: gabriel.codes

## North Star: "Noche y lima"

A sticker board at night. The page is a near-black violet surface; everything the visitor should notice is a bright, slightly tilted object stuck onto it: the photo in a white frame, pill stickers, colour cards, a diagonal lime tape. The owner picked this direction from three rendered mockups, so it is the brief, not a suggestion.

## Colour

- **Night `#120a24`** is the page. Raised surfaces: `#1c1236` (dark cards, form, socials) and `#2a1d4d` (borders, chips on dark).
- **Lime `#d4ff3a`** is the only action colour: primary buttons (with a `#8fb300` solid drop shadow), the accent half of headlines, the active nav pill, the mobile menu curtain, the reading-progress line, focus rings.
- **Lilac `#c4b5fd`** (from the logo) and **white** are the other two card colours. On lime, lilac and white the text is always night (≥ 11:1).
- **Ink `#f6f2ff`** body text on night (17:1); **mute `#b7abd6`** secondary (8.9:1).
- Violet `#7c3aed` appears only as a sticker fill with white text.

## Typography

Bricolage Grotesque (variable, trimmed to 400–800, self-hosted, preloaded) for everything. Headlines at 800 with tracking between -0.04em and -0.055em and line-height under 1. Kickers are lime with a ✦. Tiny5 is reserved for BUG RUN.

## Components

- **Button `.btn-volt`**: lime pill-rectangle (16px radius), night text, solid lime-shadow drop; lifts on hover, presses in on active. `.btn-ghost`: transparent with a 2px light border.
- **Sticker `.sticker`**: 999px pill, 800 weight, drop shadow, rotated a few degrees.
- **Card**: 32px radius, colour fill (lilac, lime, white) or dark (`night-2` + `night-3` border), tilted ±0.6–1.5° through `--r`.
- **Tag**: small night pill with white text, sits at the top of a card.
- **Chip**: outlined pill, `currentColor` border.
- **Stack tape**: full-bleed lime band rotated -2°, marquee loop.
- **Form**: dark card; fields on night with 2px `night-3` border, lime focus.

## Motion

- `[data-reveal]`: fade and rise 36px on entering the viewport (IntersectionObserver), staggered with `--d`, keeping the card's tilt.
- Marquee on the stack tape (32s linear loop).
- Spring hovers: phones and the ARCH icon straighten, the photo straightens.
- `prefers-reduced-motion`: everything visible and static, no marquee.

## Rules

- Do: one lime action per group; night text on every colour card; keep tilts small (≤ 8° on stickers, ≤ 1.5° on cards).
- Do: design at 360px first; the hero CTAs must be in the first mobile viewport.
- Don't: glows, glassmorphism or gradients; lime body text on white or lilac; new colours outside this list.

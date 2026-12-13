---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/en/index.astro"]
---

# Surface brief: home (ES `/` and EN `/en`)

Scope: the portfolio home page, Experience mode (the work leads). Audience: technical recruiters skimming on a phone, then hiring managers checking depth. Action: download the CV or send the contact form. Proof: ARCH end to end, the two client websites, Deveco.it store automation, BUG RUN backend. Constraints: Lighthouse 100, WCAG AA, bilingual, no invented claims. Content: short and direct: hero, stack tape, projects, about (three proofs), experience + education, contact, footer.

## Direction contract

THESIS: "Noche y lima": a loud, friendly, sticker-board portfolio. The owner chose it visually (option C of three rendered mockups) after rejecting four concept-led directions; it is meant to be remembered and to show taste without reading as a template.

OWN-WORLD: Near-black violet night (#120a24) with raised surfaces #1c1236/#2a1d4d. Electric lime (#d4ff3a) for every action, accent headline and active nav; lilac (#c4b5fd) from the logo as the second card colour; white as the third. Text on coloured cards is always night. Bricolage Grotesque 800, very tight tracking, for everything; Tiny5 only for BUG RUN. Pieces: tilted colour cards, pill stickers, a white-framed tilted photo, a diagonal lime stack tape, buttons with a solid drop shadow that press in.

STORY: Greeting and claim ("Hola, soy Gabriel. Llevo apps a producción."), the photo sticker with availability, the CTAs; the tape; the projects as cards (ARCH wide, the two webs with phones, BUG RUN dark); about with three proof cards; experience cards with big lime dates; a huge lime "¿Hablamos?" with email, socials and the form; footer wordmark.

FIRST VIEWPORT: Desktop: header (wordmark, nav, EN, CV), headline left 8/12, photo sticker right 4/12, lead and both CTAs below, tape peeking at the bottom. Mobile: headline, lead and both CTAs in view; photo follows.

FORM: Owner-picked from three rendered mockups (A glow/bento, B editorial serif, C bold stickers); C chosen.

FINISH: tests 40/40, Lighthouse mobile 100/100/96*/100 (* Umami blocked in the sandbox), no horizontal overflow at 390 and 1440, reduced motion leaves everything static and visible.

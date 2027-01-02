# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: technical recruiters and hiring managers / tech leads** at companies in Spain (Zaragoza or remote). They arrive from LinkedIn, a CV, a job application or search, often on a phone, and decide in seconds whether Gabriel is worth an interview. The hiring manager then checks depth: what he built, his role, how he solves problems.
- **Secondary:** non-technical HR screeners (need plain language for acronyms such as DAW/SMR) and occasional freelance clients. The site is no longer written for clients.
- **Both languages:** Spanish (default, `/`) and English (`/en`).

## Product Purpose

Personal portfolio of Gabriel Saiz de la Maza Bajo, full-stack developer (C#/.NET backend, Vue and Astro on the web, React Native + Expo on mobile). Its job is to get him hired: the visitor should understand who he is, trust the proof, and either download the CV or write through the contact form. Success = CV downloads, contact form messages from real employers, and organic visits (SEO and AI search).

## Positioning

"De la API a la App Store": one person who has shipped a full product end to end (ARCH: iOS app, .NET 9 API, admin panel, payments, real time) and automated store releases for others (Deveco.it), not only websites. He also built Skull and Bones Hispanos (sbhispanos.com), a community website with its own build calculator, notebook, animated illustrations and team panel.

## Operating Context

- Visitors skim on phones first; desktop review happens later in the hiring funnel.
- Recruiters compare many portfolios quickly; most look alike (dark template, gradients, bento grids).
- Deployed as a static Astro build to Hostinger (`dist/` → `public_html/`), with one PHP endpoint for the contact form (`/api/contact.php`).

## Capabilities and Constraints

- Astro 7 + Tailwind v4 + TypeScript, static output; bilingual ES/EN with shared components; markdown and llms.txt versions for AI agents.
- Contact form: own PHP endpoint with Cloudflare Turnstile, honeypot and per-IP limits. The email must never appear in plain text in HTML (obfuscated at build time).
- Hard requirements set by the owner: **Lighthouse 100** (mobile first), **WCAG AA accessibility**, strong technical SEO, `prefers-reduced-motion` respected.
- Scenes (ship, cloister, dance) load after the page and only run while visible; a footer button pauses them.
- Never publish: English level, NIF/DNI, phone number, what he was paid for any job. Never invent data or claims.

## Brand Commitments

- Name and handle: Gabriel Saiz / "gabriel.codes" wordmark, domain gabrielcodes.dev, logo mark in `src/assets/img/logo-g.webp` and `public/img/brand-mark*.png`.
- Green `#0e4a3c` with gold buttons `#ffd9a0`, Young Serif + Hanken Grotesk (chosen by the owner; no violet). See DESIGN.md.
- The mascot, the mini-game and the client site removed in this redesign must not come back or be mentioned.
- Only the ARCH icon is used; the current ARCH Android build and welcome screen were made by another team after he left: never attribute them to him.
- Voice: direct, honest, concrete; Spanish first.

## Evidence on Hand

- **ARCH** (Oxford University community platform), App Store: https://apps.apple.com/us/app/the-arch/id6753820007. His role: iOS app (React Native + Expo), .NET 9 API + PostgreSQL, SignalR chat, Stripe subscriptions and in-app purchases, Apple Wallet tickets, Vue 3 admin panel, in a two-person team. Challenge: his first release with Apple, many undocumented bumps in publishing, solved until live. Asset: `src/assets/scenes/arch.webp` (icon).
- **Deveco.it** (2026): 2 React Native apps (Expo EAS) and 2 Flutter apps (Codemagic) published to App Store and Google Play; fully automated CI/CD.
- **GOLIVE Services** (2024–2025, dual training): PHP/Symfony projects, WordPress/Joomla maintenance, AWS (instances, domains, SSL).
- **Skull and Bones Hispanos** (sbhispanos.com): community website, ES/EN, not run by Ubisoft; Gabriel says partner creators of the game support it (name nobody without their permission). The code is private: never link it. Built with a colleague; who did what is not confirmed yet: do not state it (`sbh.role` in `src/data/home.ts`).
- **Huvegrym** (contemporary dance **company**, not a school, huvegrym.es): website. Photos and video used with their OK, per the owner (`src/data/huvegrym-media.ts`).
- Education: DAW and SMR (Spanish vocational degrees). Photo: `src/assets/img/Yo.webp`. CV: `public/cv/Gabriel-Saiz-CV.pdf`.
- Absent (must not be fabricated): testimonials, user counts, revenue, metrics for client sites.

## Product Principles

1. Proof over claims: every capability is tied to where he actually did it.
2. The work leads; decoration never competes with it.
3. Fast and accessible is part of the pitch: the site itself demonstrates craft (Lighthouse 100, AA).
4. Short path to action: CV and contact are reachable from anywhere, especially on a phone.
5. Personality with restraint: memorable, but a hiring manager must still take it seriously.

## Accessibility & Inclusion

WCAG 2.2 AA minimum: contrast, keyboard access, visible focus, 44px touch targets on mobile, reduced motion honoured, screen-reader names for all controls, bilingual `lang` handling.

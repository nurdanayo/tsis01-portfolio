# AGENTS.md — working notes for this repository

## What this project is

A static, multi-locale personal portfolio for Nurdana Turlybekova (KBTU Software
Engineering, TSIS #01). It is intentionally **not** a React/Vite SPA — the deliverable is
plain, semantic HTML files you can drop onto any static host (InfinityFree subdomain,
GitHub Pages, etc.) and serve over HTTPS.

## Project structure

```
src/
  locales/          ← one file per locale (en, kk, ru, ja) + shared types
    types.ts        ← Locale interface + LOCALES list + DEFAULT_LOCALE
    en.ts / kk.ts / ru.ts / ja.ts
  builder/
    shell.ts        ← shared HTML template: head, nav, language bar, footer
    pages.ts        ← per-page body markup for Home/About/Projects/Sanelia/Ғақлия ғаламы/Collages/Contact
    site.css        ← the single stylesheet, copied to release/assets/site.css
    generate.ts     ← entry point: renders every locale × page and copies public assets into ./release
release/            ← generated output; upload these files to the web host
```

## Build commands

```bash
npm run site       # regenerate ./release from src/locales + src/builder
npm run typecheck  # tsc --noEmit on the app tsconfig
npm run build      # default Vite build (not used for the static site itself)
```

The generator uses `tsx` with the app tsconfig so `@/` path aliases resolve.

## Conventions

- All human-readable text lives in `src/locales/<code>.ts`, never inline in templates.
  This includes page titles, meta descriptions, nav labels, buttons, figure captions and
  **image alt text**.
- Adding a locale = add a file in `src/locales/`, register it in `types.ts` (`LOCALES`) and
  in `generate.ts` (`localeMap`). Everything else is derived automatically.
- Adding a page = add the id to `PAGES` in `shell.ts`, add a renderer in `pages.ts`, and
  add matching `meta` entries to every locale file. Case pages are not added to the primary
  navigation, but they retain same-case language links.
- URLs are locale-prefixed except English, which sits at the site root so `/` resolves
  without a redirect rule on shared hosts.

## Design system

Early-2000s personal-site aesthetic with a purikura (photo-sticker-strip) twist.

- Colours: lavender `#C8A6F4`, pink `#FF9DCE`, charcoal `#17151E`, silver `#A7A4B0`.
- Typography: cursive display font for headings, Trebuchet/Verdana body stack.
- Signature elements: purikura photo frames, marquee ribbon, chunky 2px charcoal borders,
  offset box shadows, rounded "sticker" buttons and pills.
- Layout: desktop shows the portrait beside the intro and two featured cards side by side;
  mobile stacks introduction → portrait → cards. No horizontal overflow at 360 px or 1280 px.

## Acceptance criteria

1. Every page renders in all four locales with correct `<html lang>`.
2. The language selector links to the same page in the chosen language.
3. Navigation, buttons, captions, alt text and metadata are localised.
4. Sanelia copy is descriptive only — no causal claims.
5. No personal identifiers, grades, participant-level data or credentials on the site.
6. Supplied local artwork is copied into `release/assets/` and every image has localized
   captions and meaningful alt text.
7. Visible keyboard focus, readable contrast, no horizontal overflow at 360 px / 1280 px.
8. `npm run site` regenerates `release/` deterministically.

## Do not

- Do not introduce a backend, database, auth or contact form — the brief excludes them.
- Do not invent projects, achievements, research results or personal details.
- Do not replace a missing asset with a guessed URL or an invented image.

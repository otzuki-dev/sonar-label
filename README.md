# SONAR — Sub-Harmonic Architecture

**Concept website for a fictional experimental music label and festival.**
Next.js 16 · React 19 · TypeScript · CSS Modules · two complete themes.

> **This is a concept project.** SONAR is not a real label. Releases, artists, events, prices and transactions are fictional; the player, ticket desk and checkout are explicitly simulated. No backend, no audio, no payments.

**Live demo:** https://otzuki-dev.github.io/sonar-label/ · static export on GitHub Pages

By **OTZUKI** · 2026

![SONAR — full site tour](preview/cover.webp)

## What it is

A product surface, not a poster: a searchable catalogue, release dossiers with tracklists and credits, artist residencies, a festival radar, a persistent cart and a validated three-step checkout — all driven by one data module and one semantic token layer.

Two complete skins ship in the same build:

- **ACID** — lime brutalism, hard shadows, dot grid, Syne / Space Grotesk / JetBrains Mono.
- **PHOSPHOR** — CRT terminal, scanlines, amber palette, VT323 / Courier Prime / Space Mono.

The switch persists to `localStorage` + cookie and applies before first paint. Colour, typography, radii and texture change; behaviour does not.

## Preview

| Elements & components | Themes & layout |
| --- | --- |
| ![UI elements](preview/elements.webp) | ![Theme switch](preview/themes.webp) |

![Mobile version](preview/mobile.webp)

## Features

- **Catalogue** — live search (title / artist / catalogue number / key), sort by BPM and price, format and genre filters with a live count.
- **Release dossiers** — artwork, specification, vinyl/digital/cassette pricing, tracklist previews, credits and related releases.
- **Artists** — four residents, roster and full dossiers.
- **Nights** — six events, capacity bands, low-stock and sold-out states, waitlist flow.
- **Commerce** — persistent cart (`localStorage`), quantity rules, three-step demo checkout with field validation.
- **Player** — simulated queue, seek and volume, announced through live regions.
- **Responsive** — audited from 320 to 1440 px; mobile menu with scroll lock; tracklist columns collapse below 480 px; 40 px touch targets.
- **Accessibility** — axe-core WCAG 2.1 AA: 0 violations across 8 routes × 2 themes; landmarks, heading order, visible focus, reduced motion.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, CSS Modules |
| Language | TypeScript |
| Type | `next/font` — Syne, Space Grotesk, JetBrains Mono, VT323, Courier Prime, Space Mono |
| State | React context + `localStorage` |
| Backend | none — demo by design |

## Routes

`/` · `/catalogue` · `/catalogue/[slug]` · `/artists` · `/artists/[slug]` · `/nights` · `/cart` · `/checkout` · `404`

## Live demo

The static export is hosted at **https://otzuki-dev.github.io/sonar-label/**. Player, cart and checkout run fully in the browser; nothing is sent to a server.

## Run locally

```bash
bun install
bun run dev     # http://localhost:3103
```

```bash
bun run build && bun run start
```

## Project structure

```
app/                  routes, layout, themes.css (the only token source)
components/           header, ticker, cards, browser, dossier, radar, cart, checkout, player
components/themes/    ACID and PHOSPHOR views
lib/                  data + theme registry
public/images/        artwork
preview/              README images
```

## Quality checks

- `next build` — TypeScript clean, 22 pages generated.
- axe-core WCAG 2.1 AA — 0 violations (8 routes × 2 themes).
- 0 horizontal overflow at 320 / 360 / 390 / 768 / 1024 / 1440 px.
- 23 internal pages crawled — all return `200`.

## Concept note

Every simulated surface is labelled in the interface: the player is a timer without audio, the ticket desk stores nothing and the checkout charges nothing. The project exists to demonstrate product thinking, interface systems and frontend craft — not to sell records.

---

**Author:** [OTZUKI](https://github.com/otzuki-dev) · 2026

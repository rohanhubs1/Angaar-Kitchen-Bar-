# Angaar Kitchen & Bar

A bilingual (English / हिन्दी) web experience for **Angaar Kitchen & Bar**, an open-fire modern Indian dining room in Ghaziabad. Designed around a warm candlelit aesthetic (`#17110D`, saffron gold, terracotta) with smooth scroll choreography and interactive dining tools.

## Features

- **Interactive Menu Book:** Swipeable menu spreads alongside a filterable index (dietary, course, and search).
- **Dish Inspector & Table Tasting Builder:** Inspect spice level, pairings, and allergens per dish, shortlist courses into a shared table tray with per-person estimates, share via WhatsApp, or export a keepsake menu card (PNG / print).
- **QR Table Mode:** Opening `/menu?table=<number>` highlights an active table banner for in-room ordering assistance.
- **Scroll Choreography:** Pinned open-hearth storytelling, horizontal signature dish showcase, masonry gallery parallax, and page curtain transitions with `prefers-reduced-motion` support.
- **Bilingual UI:** Instant English and हिन्दी switching persisted in `localStorage`.
- **Reservations & Events:** Time-slot availability, private dining showcase, and `.ics` calendar export *(currently backed by local mock data)*.

## Tech Stack

- **React 19** + **Vite 6** + **React Router 7**
- **GSAP + ScrollTrigger** & **Lenis** for scroll-driven animations and smooth wheel scrolling
- **Framer Motion** for page transitions, drawers, and modals
- **Custom CSS Variables** with paper-grain texture and responsive typography

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

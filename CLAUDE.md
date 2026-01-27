# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

FTY LAB website - a Next.js 15 marketing site for a soccer training facility in Watsonville, CA. Features cinematic video effects, scroll-driven animations, and Acuity Scheduling integration for booking.

## Commands

```bash
npm run dev         # Start dev server (0.0.0.0:3000)
npm run build       # Production build
npm run typecheck   # TypeScript type checking
npm run lint        # ESLint
npm run format      # Biome formatter
```

## Architecture

### Tech Stack
- **Next.js 15** with App Router (server components by default, `'use client'` for interactivity)
- **Tailwind CSS** with custom brand colors (gold: #B8860B)
- **shadcn/ui** components in `src/components/ui/`
- **GSAP ScrollTrigger** + CSS scroll-driven animations
- **Acuity Scheduling** for booking via iframe embeds

### Key Directories
- `src/app/` - Pages using App Router (programs/, schedule/, about/, contact/)
- `src/components/` - Reusable components (Navigation, Footer, ScrollAnimations, CoachScheduler, AcuityEmbed)
- `src/lib/acuity.ts` - Acuity Scheduling configuration (coaches, offerings, URL builders)
- `src/lib/utils.ts` - `cn()` utility for Tailwind class merging

### Booking System
The scheduling system uses Acuity Scheduling with:
- **Offerings**: 1-on-1, 2-on-1, 3-on-1, Groups, Pickup, Rentals (configured in `src/lib/acuity.ts`)
- **Coaches**: Walmer Martinez, Julio Varela, Adrian Rebollar (each has a calendarId for filtering)
- **URL builders**: `buildAcuityUrl()` (embed), `buildAcuityExternalUrl()` (full page), `buildAcuityEmbedDirectUrl()` (direct grid)
- **Package purchases**: Direct links to Acuity catalog for training packs

### Pricing (as of Jan 2026)
- **1-on-1**: Single $100, 4-Pack $360, 8-Pack $680, 12-Pack $900
- **2-on-1**: 8-Pack $400, 12-Pack $540
- **Groups**: 3-6 players $40/each, 7-10 $30/each, 11+ $25/each
- **Pick-up**: $10/player
- **Field Rentals**: $250/hour
- **3-on-1**: Contact for pricing

### Animation System
Two animation approaches documented in `ANIMATION_GUIDE.md`:
1. **CSS scroll-driven**: Classes like `.scroll-reveal`, `.scroll-reveal-left`, `.scroll-reveal-delay-1`
2. **GSAP ScrollTrigger**: Controller in `ScrollAnimations.tsx` for pinning, scrubbing, staggered reveals

Animations respect `prefers-reduced-motion` and use GPU-accelerated properties (transform, opacity only).

### Responsive Breakpoints
- Mobile: < 1024px (stacked layout with scroll overlay video effect)
- Desktop: >= 1024px (two-column grid with side-by-side content)

### Chat Widget
Optional Tidio chat widget for FAQ automation. Add `NEXT_PUBLIC_TIDIO_KEY` to enable.

## Environment Variables

Required in `.env.local`:
```
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_ACUITY_WALMER=<calendarId>
NEXT_PUBLIC_ACUITY_JULIO=<calendarId>
NEXT_PUBLIC_ACUITY_ADRIAN=<calendarId>
NEXT_PUBLIC_ACUITY_APPT_ONE_ON_ONE=<appointmentTypeId>
NEXT_PUBLIC_ACUITY_APPT_TWO_ON_ONE=<appointmentTypeId>
NEXT_PUBLIC_ACUITY_APPT_THREE_ON_ONE=<appointmentTypeId>
NEXT_PUBLIC_ACUITY_APPT_GROUPS=<appointmentTypeId>
NEXT_PUBLIC_ACUITY_APPT_PICKUP=<appointmentTypeId>
NEXT_PUBLIC_ACUITY_APPT_RENTALS=<appointmentTypeId>

# Optional: Chat widget
NEXT_PUBLIC_TIDIO_KEY=<your_tidio_public_key>
```

## Deployment

Deployed to Netlify with `@netlify/plugin-nextjs`. Configuration in `netlify.toml`.

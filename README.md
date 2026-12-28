# FTY LAB

Website and chat assistant for FTY LAB, an indoor soccer training facility in Watsonville, CA that I co-founded.

**Live:** [theftylab.com](https://theftylab.com)

<img src="docs/images/chat.png" width="320" alt="The FTY LAB chat assistant greeting a visitor, with a question about a 4-pack typed in the box.">

<!--
Replace this once the assistant is answering again:
open the chat, ask "How much is a 4-pack of 1-on-1 sessions?", and capture the panel with the answer.
Crop to the chat panel so no players are in the shot. Save over docs/images/chat.png.
-->

## What it does

Parents can read about programs and prices, book a session, join the waitlist, or ask the chat assistant. The assistant works from the facility's own facts (programs, prices, coaches, hours and policies), which are written into its instructions. When it isn't sure, it's told to give the facility's phone number and email.

## The chat assistant

All of it is in [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts) and [`src/components/ChatWidget.tsx`](src/components/ChatWidget.tsx).

- Streams each reply as it's written, using Anthropic's TypeScript SDK.
- Checks every request with Zod, trims each message to 500 characters and sends only the last 40.
- Allows 20 messages an hour from one IP address.
- Limits how long a reply can be.
- Gives a plain message, with the facility's phone and email, if the AI service fails.
- Handles the iPhone keyboard, which otherwise covers the input box.

## Other features

- Program pages that link to Acuity for booking.
- Contact and waitlist forms through Formspree, with Cloudflare Turnstile.
- Security headers, including a content security policy, in `next.config.js`.
- Sitemap, robots file and share images.
- Browser tests for page loads, titles and descriptions, image alt text, button labels, console errors and navigation.

## Tech stack

| Part | What it uses |
|---|---|
| App | Next.js 15 (App Router), React 18, TypeScript |
| Styling | Tailwind CSS 3, shadcn/ui |
| AI | Anthropic TypeScript SDK (`@anthropic-ai/sdk`) |
| Validation | Zod |
| Tests | Playwright |
| Hosting | Vercel |

## Setup

```bash
git clone https://github.com/geesanchez/fty-lab.git
cd fty-lab
npm install
cp .env.example .env.local
npm run dev
```

Open [localhost:3000](http://localhost:3000). The site runs without any keys. The chat needs `ANTHROPIC_API_KEY`, and `NEXT_PUBLIC_CHAT_ENABLED=true` to show the button. The forms need the Formspree values listed in `.env.example`.

Tests need the site running in another terminal:

```bash
npx playwright install chromium   # first time only
npx playwright test
npm run typecheck
```

## How it's built

Every page is static. The chat endpoint is the only code that runs on a server. There's no database and no search step: the facility's facts fit on about a page, so they go to the model with every question. That keeps the assistant simple and easy to correct. The cost is that a price change means editing the instructions as well as the page, then deploying.

**The decision I'd explain first:** the rate limit is a map in memory. It resets on every deploy, and each server instance keeps its own count, so 20 an hour is a soft limit. For a small local site that was enough to stop casual abuse without adding a database. A hard limit would need a shared store.

## Roadmap

Not built yet:

- Move the rate limit to a shared store.
- Keep prices in one file that both the pages and the assistant read.
- A short list of test questions with known answers, run before each deploy.

## License

All rights reserved. The source is public to read and isn't licensed for reuse.

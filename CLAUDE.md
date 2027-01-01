# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Runtime

Use Bun everywhere. Never use `npm`, `yarn`, `pnpm`, `node`, `ts-node`, `npx`, `jest`, `vitest`, or `vite`.

- `bun install` — install deps
- `bun run <script>` — run package.json scripts
- `bunx <pkg>` — instead of npx

## Commands

Run from `apps/web/`:

```sh
bun run dev        # Next.js dev server on :3015
bun run build      # production build
```

Run from repo root (Turborepo):

```sh
bun run dev        # runs all apps in parallel
bun run build
```

## Architecture

This is a Turborepo monorepo with one app: `apps/web` — a Next.js 15 / React 19 marketing site for Burn, a macOS menu bar app that shows Claude usage.

### Data flow: waitlist signup

`page.tsx` (client component) → `lib/waitlist.ts` → the signup app at `join.durableqa.xyz`.

This site has no database, no API routes and no secrets. The signup app (repo `Hiccup-za/waitlists`) puts the person on the list, sends the thank-you email, limits repeat tries and gives every valid signup the same answer.

- `lib/waitlist.ts` is copied from Burn's settings page in the waitlists dashboard. Don't edit it: copy it again instead. The key in it is public and only works from `burnusage.xyz`, so the form says it isn't open on localhost and on previews.
- The buttons (`hero`, `plan-free`, `plan-pro`, `plan-lifetime`, `cta`), the consent line and the allowed domain are set on that same settings page. An unknown button is saved as `hero`.
- The count shows everyone on the list, can be an hour old, and is hidden below `SHOW_COUNT_FROM` in `page.tsx`.

### Key libraries

- **Databuddy** — cookieless analytics via the `databuddy.js` script in the root layout (`next/script`); custom events through `lib/databuddy.ts` and `window.databuddy.track`.

### Styling

All styles live in `apps/web/app/globals.css` — plain CSS, no Tailwind. The design token for the brand orange is `--accent: #d97757`.

### Env vars

None.

# Website | Burn

Waitlist application for the Burn macOS menu bar app.

---

## Stack

- **Turborepo** — monorepo task orchestration
- **Bun** — package manager and runtime
- **Next.js 15** — web app
- **Waitlists** — signups go to a separate private service, so this site has no database and no secrets
- **Databuddy** — analytics


## Apps

| App | Path | Port |
|-----|------|------|
| `burn-web` | `apps/web` | 3015 |

## Getting started

```sh
bun install
bun run dev
```

## Common commands

| Command | Description |
|---------|-------------|
| `bun run dev` | Start all apps in development mode |
| `bun run build` | Build all apps |
| `bun run start` | Start all apps in production mode |
| `waitlist check burn` | Test a real signup, start to finish (from anywhere) |

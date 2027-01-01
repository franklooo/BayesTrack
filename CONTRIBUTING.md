# Contributing

Thanks for taking the time to help. This is a small, local-first app, so the rules are short.

## Getting set up

Needs Node.js 24+ (this repo pins 26.x in `mise.toml`; `mise install` sets it up).

```bash
npm ci
npm run build
npm start          # http://127.0.0.1:4321, no login on your own computer
```

Data (SQLite database, uploads, backups) lives in `DATA_DIR` — by default `~/.bayestrack/data`,
so your working copy of the repo stays clean. Use `mise run start` to get the same defaults.

## Before you open a pull request

```bash
npx tsc --noEmit   # types
npm test           # unit tests, no network needed
npm run build      # production build
```

All three run in CI on every pull request.

## Where things live

- `app/` — routes and the single page. `app/api/mcp/route.ts` is the MCP server.
- `components/` — screens.
- `lib/` — data and rules. Every user-facing action is an entry in `lib/core.ts`; adding one
  there is what makes it available to the AI agents too.
- `bin/` — launchers (`serve.mjs` for local runs, `bayestrack.mjs` for the packaged `npx` path).
- `plugins/` — MCP setup files for each AI client, generated from `lib/clients.ts`.

## Style

Match the code around you: small functions, short names, comments only where the reason is not
obvious from the code. Keep a change focused so it is easy to review.

## Reporting bugs and security issues

Bugs and feature requests: open an issue with the steps you took and what you expected.
Security problems: do not open a public issue, follow [SECURITY.md](SECURITY.md).

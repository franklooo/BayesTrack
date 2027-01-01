# Changelog

## 0.1.0

First public release of BayesTrack, a local-first project manager with AI agents and MCP built in.
BayesTrack is inspired by [Maintain](https://github.com/Rupesh9369/maintain) and is a fork of it.

### Brand and identity

- Rebrand from Maintain to BayesTrack: package name, bin (`bin/bayestrack.mjs`), environment
  variables (`BAYESTRACK_*`), MCP server name, plugins and docs.
- Data lives in `~/.bayestrack/data` (`DATA_DIR`), separate from the upstream `~/.maintain`.
- Swiss-flat identity: uniform monoline geometry, deep navy `#0A192F` + flat blue `#0066FF`
  on warm paper `#F7F7F4`; new dual-chevron icon (`app/icon.svg`, light/dark aware) and `<Logo>`.
- Mascot is `byte` (sky blue) from [agent-avatar](https://github.com/zeeli-dev/agent-avatar)
  (MIT, plush 3D on WebGL2, lite under 32px, degrades to a round face without WebGL2).

### Appearance

- Soft daylight theme (`html.light` token overrides) with a sliding theme switch; pre-paint
  script avoids a flash, and `color-scheme` / theme color follow it. Dark stays the default.

### Language

- Chinese interface with an English fallback: `components/i18n.ts` dictionary keyed by the
  English source text, `tr()` for enums, `tf()` for templates, and a segmented language switch
  in the app menu and Preferences (`localStorage.lang`, defaults to the browser language).
- Covers navigation, home, preferences, sign-in, status/priority/type labels, empty states and
  the dashboard; remaining pages fall back to English.

### Projects and tasks

- Project abbreviation (issue prefix): set in **Settings → General → Abbreviation**, 2–6 letters
  or digits, unique in the workspace; empty falls back to the first three letters of the name.
  Exposed to MCP `create_project` / `update_project`.
- `done_at` is now set when a task is created as done (not only when moved to done later).

### Open source

- LICENSE keeps the upstream MIT copyright and adds the fork line; README credits upstream.
- `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, GitHub Actions CI (Node 24: `tsc`,
  `npm test`, `next build`), `package.json` metadata (repository, homepage, bugs, keywords).

### Fixes

- AI folder allowlist resolves real paths and refuses a drive root or home folder as a root
  (macOS `/var` → `/private/var` symlink mismatch).
- `mise run stop` no longer matches its own shell (`next[-]server`, `bin/serve[.]mjs`).
- First paint of the loading text no longer mismatches hydration in Chinese.
- Removed unused `three` / `@types/three` dependencies.

### Features carried from Maintain

- Workspaces and projects linked to real folders, with tasks, bugs, features, backlog, tech debt
  and security boards, list/board/table/calendar views, roadmap, releases and changelog.
- Review flow: agents work on their own git branch, you read the diff and approve or reject.
- AI: chat beside any page, a workbench across projects, a chat per project, agents, automations,
  "ask your project" and search by meaning.
- MCP server at `/api/mcp` with setup files for Claude Code, Claude Desktop, Codex, Cursor,
  VS Code, Windsurf, Gemini CLI, OpenCode, Antigravity and Cline.
- Local-first: SQLite database (`node:sqlite`, no ORM) in `DATA_DIR`, no login on 127.0.0.1,
  optional Ollama for local models and search by meaning.

## 0.2.0 (planned)

- Project checklists: a development roadmap checklist and a recurring daily operations checklist
  (daily / weekly / monthly items that reset each period, with history and streaks), on a
  project page and an overview card, with MCP tools.

# BayesTrack

**A local-first project manager with AI agents and MCP built in.** Your projects, tasks, docs and
notes stay in a single SQLite file on your own computer — no account, no cloud, no telemetry.

[![CI](https://github.com/franklooo/BayesTrack/actions/workflows/ci.yml/badge.svg)](https://github.com/franklooo/BayesTrack/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/franklooo/BayesTrack)](https://github.com/franklooo/BayesTrack/releases)
[![License](https://img.shields.io/github/license/franklooo/BayesTrack)](LICENSE)
[![Stars](https://img.shields.io/github/stars/franklooo/BayesTrack)](https://github.com/franklooo/BayesTrack/stargazers)
[![Forks](https://img.shields.io/github/forks/franklooo/BayesTrack)](https://github.com/franklooo/BayesTrack/network/members)
[![Node](https://img.shields.io/badge/node-%E2%89%A524-3c873a?logo=node.js&logoColor=white)](https://nodejs.org)
[![MCP](https://img.shields.io/badge/MCP-server-0066ff)](https://modelcontextprotocol.io)

[Why](#why-bayestrack) · [Features](#features) · [Quick start](#quick-start) · [MCP](#connect-your-own-ai-mcp) ·
[Stack](#tech-stack) · [Credits](#built-on-the-shoulders-of-open-source) · [Roadmap](#roadmap) · [Contributing](#contributing)

> Online AI models (Claude, Antigravity, OpenCode) still receive what you send them. For fully local AI, use Ollama.

![BayesTrack home screen](docs/screenshots/home.png)

## Why BayesTrack

- **Local-first by design.** One SQLite file (`~/.bayestrack/data/app.db`), one server process on
  `127.0.0.1:4321`, no login on your own computer. Back up by copying a file.
- **AI that you review, not AI that runs away.** Agents work on their own git branch; you read the
  diff and approve or reject. MCP tokens can be limited to one project and never push to GitHub.
- **A calm Swiss-flat look.** Uniform monoline geometry, deep navy `#0A192F` with one flat blue
  `#0066FF` on warm paper `#F7F7F4`. Dark and soft daylight themes, English and Chinese, a plush
  mascot that reads at 16px.
- **Yours to fork.** MIT licensed, small stack (Next.js + React + `node:sqlite`), every action in
  one file (`lib/core.ts`), GitHub Actions CI on Node 24.

## Features

**Plan**
- Workspaces and projects linked to real folders
- Tasks, errors, features, backlog, tech debt and security boards
- List (default), board, table and calendar views, with drag and drop
- Planning by week, roadmap timeline, releases
- Priorities, sizes, due dates, labels, sub-tasks, blocked by, repeating tasks
- Project issue prefix (abbreviation) such as `BT-12`, set in Settings → General
- Saved views, search and command menu (Ctrl+K)
- Templates, and import from GitHub issues or a Linear CSV export

**Review and ship**
- Approve or reject finished work with a reason; rejected work waits in Cancelled
- File tree, preview, editing and diffs with line numbers
- Pull requests through your GitHub CLI login: list, read, comment, merge, close
- Commits that say `fixes BT-3` move that task to review
- Changelog from merged pull requests and finished tasks
- Launch list of 200+ points with the documents behind them, plus your own

**AI**
- Chat beside any page, a Workbench across all projects, and a chat per project
- Runs Claude Code, Antigravity, OpenCode and Ollama, with model and effort choice
- **Safe runs:** the agent works on its own git branch; you read the diff and approve
- Built-in and custom agents, with files and context
- Automations on new errors, rejected reviews, schedules and more
- Ask your project, and search by meaning
- Voice typing with a local Whisper model

**Around the project**
- Documents, stack and features, assets (logo, screenshots, demo video, taglines)
- Marketing channels, post planner and AI writer, YouTube planning
- Time tracking, weekly progress and burn-up charts
- Inbox updates, live alerts and desktop notifications
- Backup and restore, JSON export
- Works on phones

**Make it yours**
- Soft daylight and dark themes, following your system or picked by hand
- English and Chinese interface with a segmented language switch
- MCP server at `/api/mcp` + ready-made setup for 10 AI clients

## Quick start

Needs [Node.js 24+](https://nodejs.org) and git.

```bash
npx github:franklooo/BayesTrack           # first run installs and builds, later runs start at once
npx github:franklooo/BayesTrack --app     # opens in its own window, like a desktop app
```

Data goes to `~/.bayestrack`. Use `--port 5000` to change the port.

From a clone:

```bash
npm ci
npm run build
npm start            # http://localhost:4321   (Windows: start.bat)
npm run dev          # development
npm test             # node --test tests/core.test.ts
```

With [mise](https://mise.jdx.dev) (pins Node 26 and sets `DATA_DIR=~/.bayestrack/data`):

```bash
mise run install     # npm ci
mise run build       # next build
mise run start       # serve on 127.0.0.1:4321
mise run status      # is it listening?
mise run stop        # stop it
mise run doctor      # check node / npm / next / deps
```

## Demo account

On an empty database only:

```bash
npm run demo
```

| Email | Password |
| --- | --- |
| `demo@bayestrack.local` | `bayestrack-demo-123` |

On your own computer no login is needed: the app opens as its owner. This applies to `npm start`, `npm run dev`, `start.bat` and `npx`, which listen on this computer only. Started any other way, from `start-phone`, or with `APP_HOSTS` or `REQUIRE_LOGIN=1` set, the app asks for the password.

It creates a sample workspace and project. **The password is public**, so use it only to try the app. Without it, sign up on first launch: the first account is the owner of the computer and the only one that can link folders and run agents.

## Screenshots

> Some shots still show the earlier Maintain look (Windows demo paths, old logo). A fresh set is
> tracked in the issue list (BT-10).

### Project overview

![Project overview](docs/screenshots/overview.png)

### All issues

![All issues](docs/screenshots/issues.png)

### Planning

![Planning](docs/screenshots/planning.png)

### Roadmap

![Roadmap](docs/screenshots/roadmap.png)

### Insights

![Insights](docs/screenshots/insights.png)

### To do

![To do](docs/screenshots/todo.png)

### Features

![Features](docs/screenshots/features.png)

### Errors

![Errors](docs/screenshots/errors.png)

### Security

![Security](docs/screenshots/security.png)

### Tech debt

![Tech debt](docs/screenshots/debt.png)

### Releases

![Releases](docs/screenshots/releases.png)

### Changelog

![Changelog](docs/screenshots/changelog.png)

### Workbench

![Workbench](docs/screenshots/workbench.png)

### Project chat

![Project chat](docs/screenshots/chat.png)

### Agents

![Agents](docs/screenshots/agents.png)

### Automations

![Automations](docs/screenshots/automations.png)

### Ask your project

![Ask your project](docs/screenshots/ask.png)

### Documents

![Documents](docs/screenshots/documents.png)

### Files

![Files](docs/screenshots/files.png)

### Assets

![Assets](docs/screenshots/assets.png)

### Stack and features

![Stack and features](docs/screenshots/stack.png)

### Marketing

![Marketing](docs/screenshots/marketing.png)

### Marketing planner

![Marketing planner](docs/screenshots/marketing-planner.png)

### Launch list

![Launch list](docs/screenshots/launch-list.png)

### Inbox

![Inbox](docs/screenshots/inbox.png)

### Workspace settings

![Workspace settings](docs/screenshots/settings.png)

### On a phone

<img src="docs/screenshots/phone.png" alt="Phone view" width="300">

## AI setup (all optional)

| Tool | What to do |
| --- | --- |
| Claude Code, Antigravity, OpenCode | Install the CLI and sign in. BayesTrack uses your own login. |
| Ollama | Install from [ollama.com](https://ollama.com), then download models in the app. `nomic-embed-text` enables search by meaning. |
| Voice | Python with `faster-whisper`, plus `ffmpeg`. `WHISPER_MODEL` picks the model (default `small`). |
| GitHub | `gh auth login` |

Agents started by the app can edit files but cannot run shell commands.

## Connect your own AI (MCP)

The app is an MCP server at `http://localhost:4321/api/mcp`. Generate a token under **Settings → AI agents**, which also shows the exact setup for Claude Code, Claude Desktop, Antigravity, Codex, Cursor, VS Code, Windsurf, Gemini CLI, OpenCode and Cline. The same files are in [`plugins/`](plugins/).

```jsonc
// e.g. Cursor / Claude Desktop style
{
  "mcpServers": {
    "bayestrack": {
      "url": "http://localhost:4321/api/mcp",
      "headers": { "Authorization": "Bearer YOUR_TOKEN" }
    }
  }
}
```

A token can read, change and permanently delete your data and write project files. It cannot delete a project, manage members or tokens, restore backups, or push to GitHub. Give it only to tools you trust, and revoke it when done.

## Use it from your phone

`start-phone.bat` (or `node start-phone.mjs` after a build) shares the app on your Wi-Fi. It is plain HTTP, so use it only on a network you trust. New accounts are off while it runs.

## Settings

| Variable | Meaning |
| --- | --- |
| `DATA_DIR` | Where the database, uploads and backups live (default `./data`; mise sets `~/.bayestrack/data`) |
| `BAYESTRACK_PORT` / `BAYESTRACK_HOST` | Port and host for the launcher (default `4321` / `127.0.0.1`) |
| `BAYESTRACK_LOCAL=1` | Started by a local launcher: skip the login on this computer |
| `OLLAMA_URL` | Ollama address |
| `APP_HOSTS` | Host names allowed to reach the app (turns the login back on) |
| `REQUIRE_LOGIN=1` | Always ask for the password |
| `PROJECTS_DIR` | Root folder where AI agents may create new projects (default `~/BayesTrackProjects`) |
| `WHISPER_MODEL` | Local voice-typing model (default `small`) |
| `NEXT_DIST` | Build output folder (default `.next`) |

This app is built for your own computer. Before putting it on the internet it needs HTTPS, signup limits and email verification at the least.

## Tech stack

| Layer | What |
| --- | --- |
| Runtime | Node.js 24+ (mise pins 26.x), zero native dependencies |
| App | Next.js 16 (App Router, API route handlers), React 19, TypeScript 7 |
| Styling | Tailwind CSS 4 with CSS-variable theme tokens, `tw-animate-css` |
| Data | SQLite via Node's built-in `node:sqlite` (WAL, foreign keys, parameterized SQL), no ORM |
| Content | `marked`, `react-markdown` + remark-gfm, `highlight.js` + `shiki` |
| UI | `lucide-react` icons, `radix-ui` primitives, Inter Variable via `@fontsource` |
| AI / integration | MCP over Streamable HTTP (`/api/mcp`), `claude` / `codex` / `antigravity` / `opencode` CLIs, Ollama HTTP, `git` + `gh` |
| Tests / CI | `node --test` (26 cases), `tsc --noEmit`, `next build`, GitHub Actions on Node 24 |

## Built on the shoulders of open source

- **[Maintain](https://github.com/Rupesh9369/maintain)** by Rupesh Sharma — the project BayesTrack was
  inspired by and is a fork of (recommended by Grok Bot). MIT, original copyright kept in [LICENSE](LICENSE).
- **[agent-avatar](https://github.com/zeeli-dev/agent-avatar)** by Manno Beats / Zeeli — the plush
  WebGL2 mascot (`byte`, sky blue), MIT.
- **[Next.js](https://nextjs.org)**, **[React](https://react.dev)**,
  **[Tailwind CSS](https://tailwindcss.com)** — the app shell.
- **[SQLite](https://sqlite.org)** and Node's `node:sqlite` — the whole database in one file.
- **[Inter](https://rsms.me/inter/)** — the typeface, bundled locally by `@fontsource`, no Google Fonts request.
- **[lucide](https://lucide.dev)**, **[Radix UI](https://www.radix-ui.com)**, **[highlight.js](https://highlightjs.org)**,
  **[Shiki](https://shiki.style)**, **[marked](https://marked.js.org)**, **[react-markdown](https://github.com/remarkjs/react-markdown)**.
- **[Ollama](https://ollama.com)** and the **[Model Context Protocol](https://modelcontextprotocol.io)** — local models and the AI tool boundary.

## Roadmap

- **0.1.0 (released)** — rebrand, Swiss-flat identity, daylight theme, Chinese interface, project
  issue prefix, open-source scaffolding and CI. See [CHANGELOG.md](CHANGELOG.md).
- **0.2.0 (planned)** — project checklists: a **development roadmap** checklist and a recurring
  **daily operations** checklist (daily / weekly / monthly items that reset each period, with
  history and streaks), an overview card and MCP tools.
- Smaller ideas live in [ROADMAP.md](ROADMAP.md).

## Star history

[![Star History Chart](https://api.star-history.com/svg?repos=franklooo/BayesTrack&type=Date)](https://star-history.com/#franklooo/BayesTrack&Date)

## Contributing

Code lives in `app/` (routes and the single page), `components/` (screens) and `lib/` (data and rules). Every action is in `lib/core.ts`, and an entry in its tool list makes it available to AI. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE)

BayesTrack is inspired by [Maintain](https://github.com/Rupesh9369/maintain) by Rupesh Sharma, recommended by Grok Bot, and is a fork of it; the original copyright notice is kept in the license.

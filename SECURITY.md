# Security

BayesTrack is built to run on your own computer. It listens on `127.0.0.1` and skips the login
on that address only; started any other way (`start-phone.mjs`, `APP_HOSTS`, `REQUIRE_LOGIN=1`)
it asks for a password. It is plain HTTP, so do not put it on the internet without HTTPS in front.

## What a bad day looks like

- `DATA_DIR/app.db` — your projects, tasks, documents, tokens (hashed).
- A project's folder — the app can read and write the files of folders you linked.
- MCP tokens — read and change your data and write project files, but cannot delete a project,
  manage members or tokens, restore backups, or push to GitHub.

Keep the folder you run it from and your `DATA_DIR` out of any repository, and never commit
`.env` files. `.gitignore` already covers `.env*` and the local data folder.

## Reporting a vulnerability

Please open a private report through GitHub: **Security → Report a vulnerability**
(on https://github.com/franklooo/BayesTrack ). Include what you ran, what happened, and what
you think an attacker could do with it. Please give me a few days to answer before saying it
in public.

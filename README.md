# Node.js and Postgres starter for Dmaap

A JSON API in plain Node.js (no framework) that keeps its data in a Postgres database, with a migration and a health check. Ready to run on [Dmaap](https://dmaap.com).

[![Deploy on Dmaap](https://app.dmaap.com/button.svg)](https://app.dmaap.com/new?repo=https://github.com/dmaap-com/starter-node-postgres)

## Deploy it

**With the button above.** It deploys this repository into your own Dmaap account, **with a Postgres database**: Dmaap creates the database, connects it to the app, runs the migration and starts the API. Sign in (or sign up) with your e-mail address, check what will be created, and click *Deploy*.

**From your AI coding tool.** Clone this repository, open the folder in Claude Code, Codex, Cursor or VS Code, and paste:

```text
Read https://app.dmaap.com/docs/deploy-with-ai.md and deploy this project on dmaap.com
```

It asks for your e-mail address and the code Dmaap mails you, and puts the app online without leaving the chat. Nothing to install.

**As your own copy.** Click *Use this template* on GitHub, change it, and deploy your copy with the button (change the address after `repo=` in the link to your repository). Or deploy the folder:

```sh
curl -fsSL https://app.dmaap.com/install.sh | sh     # Windows: powershell -c "irm https://app.dmaap.com/install.ps1 | iex"
dmaap login
dmaap db create -p notes --kind postgres db
dmaap db attach -p notes db -s api
dmaap up -p notes -s api
```

## Try it

```sh
curl https://YOUR-ADDRESS/health
curl -X POST https://YOUR-ADDRESS/notes -H 'Content-Type: application/json' -d '{"text": "hello"}'
curl https://YOUR-ADDRESS/notes
```

| Route | What it does |
|---|---|
| `GET /` | Lists the routes |
| `GET /notes` | The last 50 notes |
| `POST /notes` | Adds a note: `{"text": "..."}`, 1 to 500 characters |
| `GET /health` | Answers `ok` once the app and the database work |

## Run it on your computer

Needs Node.js 20 or newer and a Postgres database.

```sh
npm install
export DATABASE_URL=postgres://user:password@localhost:5432/notes   # PowerShell: $env:DATABASE_URL = "..."
npm run migrate
npm start
```

Then open http://localhost:3000.

## What is in it

| File | What it does |
|---|---|
| `server.js` | The API, on Node's built-in `http` module. Listens on `0.0.0.0` and the `PORT` that Dmaap sets |
| `db.js` | The connection pool, from `DATABASE_URL` |
| `migrate.js` | Creates the `notes` table. Safe to run again |
| `dmaap.template.json` | What the Deploy button creates: the database `db` and the service `api`, connected, with the migration before each deploy |
| `platform.json` | The same health check and migration, for deploys from a folder or GitHub |

When a database is attached, Dmaap sets `DATABASE_URL` (and `PGHOST`, `PGUSER` and the rest) on the service. Inside a Dmaap project the connection does not use TLS, so no SSL settings are needed. Postgres is backed up daily and the last 7 backups are kept. See [Databases](https://app.dmaap.com/docs/databases).

## Next steps

- **Your own domain:** [Custom domains](https://app.dmaap.com/docs/custom-domains).
- **Deploy on every push:** [Deploy from GitHub](https://app.dmaap.com/docs/deploy-github).
- **A background worker or a cron job** from the same code: [Workers and cron jobs](https://app.dmaap.com/docs/workers-and-cron).
- The full guide: [Deploy a Node.js and Express API on Dmaap](https://dmaap.com/guides/deploy-express/).

## License

MIT. The `pg` package is under its own license.

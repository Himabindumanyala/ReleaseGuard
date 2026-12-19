# ReleaseGuard

ReleaseGuard aims to help teams identify deployment risks before shipping software.
Phase 2 provides a welcome page and a small HTTP API. The scoring workflow shown
on the page is a preview. Assessments and authentication are outside this phase.

## Local setup on Windows

Use Node.js 24 and npm 11. Start each PowerShell block at the repository root.
Stop a development process with Ctrl+C.

Both workspaces include npm lockfiles. If dependencies are already installed
and unchanged, skip the install lines. If Vitest reports a missing Rolldown
native binding, run `npm.cmd ci --include=optional` in `server`, then retry
`npm.cmd test`. This replaces the installed dependencies using the lockfile.

### API tests

Vitest runs once. Supertest sends requests directly to the Express app,
so tests work without a running server, MongoDB, or a local environment file.

```powershell
Set-Location server
npm.cmd install
npm.cmd test
```

### Start the API

Install the server dependencies in the previous step before starting the API.

Start MongoDB locally on port 27017 or configure a reachable database in
`server/.env`. Keep credentials out of Git. The example uses port 5000 for HTTP.

```powershell
Set-Location server
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm.cmd run dev
```

Node loads configuration through dotenv. Mongoose connects before Express
starts listening. Use `npm.cmd start` to run without file watching.
Open http://localhost:5000/api/health for process status, uptime in seconds
and a timestamp. An unknown path such as /api/missing returns JSON with HTTP 404.

### Web client

```powershell
Set-Location client
npm.cmd install
npm.cmd run build
npm.cmd run dev
```

Open http://localhost:5173, the origin allowed by the API's CORS configuration.
React renders the page, Tailwind CSS 4 generates styles through PostCSS,
and Vite writes the production build to `client/dist`. Use `npm.cmd run preview`
after building to inspect that output.

See the [Code0 development log](docs/code0-development-log.md) for verification history.

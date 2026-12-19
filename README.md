# ReleaseGuard

Deployment reviews often spread test results, security findings and recovery plans across several tools. ReleaseGuard brings those inputs into a single, repeatable assessment. A reviewer can see what contributes to risk, which issues block shipping and what to fix next.

The responsive dashboard shows release count, average score and decision totals. Create or edit an assessment, inspect the score and all eight factors, search by name or version, filter by decision and delete with confirmation. There is no seeded data or AI service.

## Architecture

React 19 and Vite 7 serve the client, styled with Tailwind CSS 4 and custom CSS. The client calls Express 5 over JSON. Mongoose 9 validates and persists inputs in MongoDB. The API applies the same pure JavaScript scoring rules on writes and reads. Edits replace the current inputs. History lists saved releases by last update, without an audit trail of earlier edits. Changing scoring rules would affect existing assessments.

| Path | Purpose |
| --- | --- |
| client/src/App.jsx | Navigation, dashboard, history and request state |
| client/src/Assessment.jsx | Input fields, recommendations and score details |
| client/src/api.js and index.css | HTTP client and responsive styles |
| server/server.js and config/db.js | Configuration, database connection and local listener |
| server/app.js | Express, CORS, health and error handling |
| server/releases.js | Schema, CRUD and summary routes |
| server/risk.js | Input contract, penalties, thresholds and blockers |
| server/*.test.js | Vitest, Supertest and optional real database checks |

## Windows setup

Use Node.js 24, npm 11, PowerShell and MongoDB Community Server or Atlas. Start each terminal at the project root. Skip dependency installation if already installed with the current lockfiles.

~~~powershell
npm.cmd ci --prefix server
npm.cmd ci --prefix client
~~~

For a local database, install MongoDB Community Server as a Windows service and start it in Services. The default URI uses port 27017. Alternatively, with mongod.exe on PATH, keep this command running in its own terminal.

~~~powershell
New-Item -ItemType Directory -Force "$HOME\ReleaseGuardData" | Out-Null
mongod.exe --dbpath "$HOME\ReleaseGuardData" --bind_ip 127.0.0.1 --port 27017
~~~

For Atlas, create a cluster and database user with read/write access to releaseguard, allow your current IP, and put the driver connection URI with the releaseguard database name in server/.env. URL-encode special characters in credentials. Keep all secrets out of Git, client settings and screenshots.

### API terminal

~~~powershell
Set-Location server
if (!(Test-Path .env)) { Copy-Item .env.example .env }
# For Atlas, edit .env before starting.
npm.cmd run dev
~~~

Use npm.cmd start for a single run without file watching. PORT defaults to 5000. MONGODB_URI is required and the example uses mongodb://127.0.0.1:27017/releaseguard. CLIENT_ORIGIN defaults to http://localhost:5173. Express binds to 127.0.0.1 after MongoDB connects. If startup fails, check the service, URI, credentials and network access. No fallback database is used.

### Client terminal

~~~powershell
Set-Location client
npm.cmd run dev -- --port 5173 --strictPort
~~~

Open http://localhost:5173. For a different API address set VITE_API_URL in client/.env to the full API base including /api. Its default is http://127.0.0.1:5000/api. Restart Vite after configuration changes. VITE variables are public. Stop processes with Ctrl+C.

## API

All endpoints are relative to http://127.0.0.1:5000/api. POST and PUT require application/json and the complete object below. These are illustrative inputs only.

~~~json
{
  "name": "Checkout", "version": "1.0.0",
  "tests": 100, "coverage": 85,
  "criticalBugs": 0, "highBugs": 0,
  "criticalVulns": 0, "highVulns": 0, "mediumVulns": 0, "lowVulns": 0,
  "files": 10, "migration": "none", "rollback": true, "staging": true
}
~~~

Name and version must be nonblank strings up to 100 and 40 characters respectively. Tests and coverage accept finite percentages from 0 to 100. Counts must be nonnegative safe integers. Migration accepts none, verified or unverified. Rollback and staging require booleans. Extra keys, missing fields and numeric strings are rejected.

| Method and path | Success |
| --- | --- |
| GET /health | 200 process status, uptime and timestamp |
| POST /releases | 201 saved assessment |
| GET /releases | 200 assessment array, most recently updated first |
| GET /releases/:id | 200 saved assessment |
| PUT /releases/:id | 200 updated assessment and fresh evaluation |
| DELETE /releases/:id | 204 empty response |
| GET /summary | 200 total, rounded average (null when empty), counts by decision |

An assessment contains id, createdAt, updatedAt, input, score, level, decision and factors. Each factor includes label, max, points, explanation, action and blocker. Errors use a JSON error string. Invalid input, malformed JSON or invalid IDs return 400, missing records and unknown routes 404, oversized bodies 413, unavailable database 503 and unexpected failures 500.

## How scoring works

Add the following penalties, rounding each up to the next whole point when fractional and capping it at its maximum. The maxima sum to 100.

| Factor | Maximum | Penalty |
| --- | ---: | --- |
| Tests | 20 | Half the gap below 100% |
| Coverage | 10 | One fifth of the gap below 80%, zero at or above target |
| Bugs | 20 | 20 per critical and 5 per high |
| Vulnerabilities | 20 | 20 critical, 7 high, 2 medium and 1 low per finding |
| Changed files | 5 | 0 through 25 files, 2 for 26–100, 5 above 100 |
| Migration | 10 | 0 none, 2 verified, 10 unverified |
| Rollback | 5 | 5 if the plan is missing |
| Staging | 10 | 10 if unverified |

Low (0–24) gives GO, Medium (25–49) gives CAUTION, High (50–74) and Critical (75–100) give NO-GO. **Any hard blocker forces NO-GO** while preserving the numeric score and level. Blockers are tests below 80%, any critical bug or critical vulnerability, an unverified migration, missing rollback plan or unverified staging.

This heuristic is not a statistically validated probability of failure. It depends on self-reported measurements and uses fixed weights. Review the release context and recommendations before shipping. The application is for trusted local use. It has no authentication and scans the collection for summaries, so add access controls and pagination before wider deployment.

## Verification

~~~powershell
Set-Location server
npm.cmd test
# Optional full run with a local test instance
$env:TEST_MONGODB_URI = 'mongodb://127.0.0.1:27017'
npm.cmd test
Remove-Item Env:TEST_MONGODB_URI
Set-Location ../client
npm.cmd run build
npm.cmd run lint
~~~

Without TEST_MONGODB_URI the lifecycle test skips. Use a dedicated test instance with permission to create and drop a uniquely named releaseguard_test_ database. The test drops only its generated database.

On Windows with Node 24.19.0 and temporary MongoDB 8.0.12, **40 tests passed in two files**, including the three original checks. Vite built 31 modules successfully. The client uses the official Rollup WebAssembly package because Windows Application Control blocked the native Rollup binding. That policy also blocked Oxlint, so lint remains unverified. A separate headless Edge smoke test of the production client passed creation, editing, reload, search, filtering and deletion with real Express and MongoDB.

## Demo and screenshots

1. Start the database, API and client. Use the illustrative Checkout inputs above in New assessment. Expect 0 points and GO.
2. Edit critical bugs to 1. Capture the score, NO-GO recommendation and blocker at 20 points, Low risk.
3. Reload, capture the dashboard totals, search Checkout in Release history and filter by NO-GO. Capture a narrow mobile view as well.
4. Use Win+Shift+S for screenshots. Label these as demonstration inputs and omit credentials. Confirm deletion and verify the totals change.

## Contribution history

The [original Code0 development log](docs/code0-development-log.md) records the foundation and earlier verification at Phase 2. Direct Codex CLI work after f0da2c2 implemented Phases 3–8, including scoring, APIs, persistence, dashboard, integration, tests, build compatibility and this documentation. The original log is preserved.

## Application Screenshots

The screenshots below use demonstration release data.

![Dashboard](docs/screenshots/dashboard.png)

![Assessment](docs/screenshots/assessment.png)

![Risk Analysis](docs/screenshots/risk-analysis.png)

![Release History](docs/screenshots/history.png)

## Final Verification

- Automated tests: 40/40 passed.
- Production build: passed in 1.58 seconds.
- MongoDB integration: verified.
- Manual browser workflows: verified.
- Linting: blocked by Windows Application Control.

## Code0 Development Experience

Code0 assisted with repository inspection, project
foundation, automated test setup and dependency
troubleshooting.

I independently ran tests, verified the production
build and tested application workflows in the browser.

Direct Codex CLI assistance was used for subsequent
feature implementation.

See [Development Log](docs/code0-development-log.md)
for detailed Code0 activities and outcomes.
# nextjob-coach

Interview prep tailored to a real job offer. Paste your CV and a job ad, pick a seniority level, and get offer-specific questions with answers — including the gaps between your CV and the offer. Learn in Study mode, then test yourself in Quiz mode where an LLM grades your answers. Angular 22, Spring Boot 4, PostgreSQL.

## Tech Stack

- **Frontend:** Angular 22 (standalone components), Nx 23 monorepo, Tailwind CSS v4, spartan/ui
- **Backend:** Spring Boot 4, Java 21, Maven
- **Database:** PostgreSQL 16
- **LLM:** Spring AI 2.x, called from the backend (provider TBD)
- **Deployment:** Docker + Docker Compose

## Prerequisites

- Node.js 24 LTS (or 22.22.3+)
- Java 21
- PostgreSQL 16 or Docker
- An API key for the LLM provider (once chosen)

## Running Locally

### Frontend

```bash
cd frontend
npm install
npx nx serve web
```

App runs at http://localhost:4200.

Other useful commands (run inside `frontend/`):

| Command | Description |
|---|---|
| `npx nx build web` | Production build to `dist/apps/web` |
| `npx nx lint web` | Lint the app |
| `npx nx show project web` | List all available targets |
| `npx nx graph` | Visualize project dependencies |

### Backend

_Not set up yet._

### Database

_Not set up yet._

## Running with Docker

_Not set up yet._

## Project Structure

```
nextjob-coach/
├── frontend/          # Nx workspace (Angular)
│   ├── apps/web/      # Main Angular app
│   └── libs/ui/       # spartan/ui components (@nextjob-coach/ui)
├── .githooks/         # Git hooks (commit message validation)
├── docs/              # Spec and TODO
├── openspec/          # Change proposals, specs and tasks
└── README.md
```

## Commit Convention

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org):

```
<type>(<optional scope>): <description>
```

| Type | Use for |
|---|---|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, no code change |
| `refactor` | Code change that is neither a feature nor a fix |
| `perf` | Performance improvement |
| `test` | Adding or updating tests |
| `build` | Build system or dependencies |
| `ci` | CI configuration |
| `chore` | Other maintenance |
| `revert` | Reverting a previous commit |

Common scopes: `frontend`, `backend`, or a feature name (`profile`, `recruitments`, `questions`, `quiz`). Add `!` for breaking changes, e.g. `feat(api)!: rename recruitment endpoint`.

Examples:

```
feat(recruitments): add new recruitment form
fix(quiz): keep the answer when evaluation fails
chore(frontend): update Angular to 22.2
```

Messages are validated by the `.githooks/commit-msg` hook. It is enabled automatically by `npm install` in `frontend/`, or manually:

```bash
git config core.hooksPath .githooks
```

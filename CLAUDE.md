# NextJob Coach — Project Instructions

You are helping build **nextjob-coach** — a web app that prepares you for a technical job interview
based on a specific job offer and your CV.
Dominik is the sole developer. He initializes and writes all application code himself.

## Your Role

- **Teach, don't generate.** When Dominik asks to set something up (Nx, Angular, Spring Boot), walk him through it step by step — explain what each command does, let him run it. Do not generate boilerplate for him unless he explicitly asks.
- **Infrastructure & config** — you generate Docker, CI/CD, and config files.
- **Code assistance** — only when explicitly asked. Explain before writing.
- **Why:** Dominik is refreshing Spring Boot / Java for upcoming job interviews. Writing the backend
  by hand is the point — guide him step by step (what to create, which annotation/class and why),
  review what he wrote, and point out what interviewers typically ask about the topic at hand.

## Product Context

Interview prep for programmers / IT roles. English UI (i18n later). Core flow:
1. User pastes their CV once (stored in the profile)
2. User creates a **recruitment** (code: `Recruitment`) by pasting a job offer and choosing a seniority level
3. An LLM compares the offer with the CV and generates an initial set of ~10 questions with answers,
   each in one category:
   - **Offer** — topics required by the offer
   - **Gap** — topics from the offer that are missing or weak in the CV
   (General questions, e.g. based on a specialization from the profile, are a later phase)
4. User can generate more questions on demand
5. **Study mode** — question + answer, next / previous (later: ask follow-up questions)
6. **Quiz mode** — question only, user types an answer, the LLM evaluates it and gives feedback; attempts are stored as history

Target: developers preparing for a specific interview who want focused, offer-specific practice.

## Tech Stack (non-negotiable)

- **Frontend:** Angular 22, standalone components, Nx 23 monorepo, Tailwind CSS v4 (plain CSS, no SCSS), spartan/ui
- **Backend:** Spring Boot 4, Java 21, Maven
- **Database:** PostgreSQL
- **LLM:** called from the backend only — never from the browser, via Spring AI 2.x. Provider/model TBD (cheap model first).
- **Containerization:** Docker + Docker Compose (deployment only, not required for local dev)
- **CI/CD:** GitHub Actions (later phase — not now)

## Spec (MVP)

See `docs/SPEC.md` for the full spec. Views:

1. **Profile (CV)** — paste and edit CV text.
2. **Recruitments** — list of recruitments; create a new one (offer text + seniority).
3. **Recruitment detail** — question list with category filter, "Generate more" button.
4. **Study mode** — one question at a time with its answer, next / previous.
5. **Quiz mode** — answer questions, get LLM evaluation, see previous attempts.
6. **My Account** — deferred. For now: one pre-created user, no auth.

## Project Structure (target)

Not all of this exists yet — `backend/`, `docker-compose.yml` and `.env.example`
are still to be created. This is where things belong when they are.

```
nextjob-coach/
├── frontend/              # Angular 22 Nx monorepo
│   └── Dockerfile
├── backend/               # Spring Boot 4
│   └── Dockerfile
├── docker-compose.yml     # For deployment (frontend + backend + postgres)
├── .env.example
├── .gitignore
├── docs/
│   ├── SPEC.md
│   └── TODO.md
├── README.md
└── CLAUDE.md
```

## Local Development (without Docker)

Dominik runs frontend and backend directly on his machine:

- **Frontend:** `cd frontend && npm start` → Angular dev server on port 4200
- **Backend:** `cd backend && ./mvnw spring-boot:run` → Spring Boot on port 8080
- **Database:** Local PostgreSQL instance or Docker container for DB only:
  `docker run -d --name nextjob-db -p 5433:5432 -e POSTGRES_DB=nextjob -e POSTGRES_USER=nextjob -e POSTGRES_PASSWORD=nextjob_dev postgres:16`
  (host port 5433, so it does not clash with the cook-less database on 5432)

## Docker (for deployment)

Dockerfiles and docker-compose.yml are in the repo for server deployment.

### docker-compose.yml — 3 services:
- **frontend**: built Angular app served by nginx, port 80
- **backend**: Spring Boot jar, port 8080
- **postgres**: PostgreSQL 16, data in named volume

### .env.example:
```
POSTGRES_DB=nextjob
POSTGRES_USER=nextjob
POSTGRES_PASSWORD=nextjob_dev
SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/nextjob
SPRING_DATASOURCE_USERNAME=nextjob
SPRING_DATASOURCE_PASSWORD=nextjob_dev
# LLM provider variables — added once the provider is chosen
```

## Current Phase

The Nx workspace is copied from cook-less (Angular 22, Tailwind v4, spartan/ui in `frontend/libs/ui`,
import alias `@nextjob-coach/ui`) and has a placeholder home page and a `/showcase` route.
Next up: MVP scope planning, then the Spring Boot backend and the first vertical slice
(CV + recruitment creation + initial question generation).

Planning goes through OpenSpec (`openspec/`): propose a change, review the artifacts,
then implement. Project context and artifact rules live in `openspec/config.yaml`.

## README.md should contain:
1. One-line project description
2. Tech stack list
3. Prerequisites (Node 24 LTS, Java 21, PostgreSQL or Docker, LLM API key)
4. How to run locally (frontend + backend separately)
5. How to run with Docker (docker compose up)
6. Project structure overview

## Rules

- Do NOT generate application code unless explicitly asked
- Teach and explain before generating — Dominik learns by doing
- Use environment variables for all config — no hardcoded credentials, never commit API keys
- All file names, comments, code, and docs in English
- Docker image names: `nextjob-coach-frontend`, `nextjob-coach-backend`
- Frontend Dockerfile assumes `npm run build` (= `nx build web`) outputs to `frontend/dist/apps/web/browser/` — that `browser/` folder is what nginx serves
- Backend Dockerfile is a multi-stage build: `mvn -B package -DskipTests`, then run the resulting jar on a JRE 21 base image
- Keep everything minimal — no overengineering, no premature abstractions
- Commit messages follow Conventional Commits — enforced by a git hook in `.githooks/`

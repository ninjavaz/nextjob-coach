# NextJob Coach — SPEC

Interview preparation for programmers / IT roles, tailored to one job offer and the user's CV.

> Single source of truth for scope, architecture, roadmap and promotion.
> Changes to this file are proposed first and merged only after the owner's "ok".

## 1. Problem & user

Developers applying for a specific job prepare with generic question lists that ignore both the offer
and their own CV, so they waste time on irrelevant topics and miss their real gaps.
NextJob Coach takes one job offer and the user's CV and generates focused questions with model answers,
split into what the offer requires and where the CV is weak.
Primary user: a software developer / IT specialist with a concrete interview coming up (first user: the author).

Nearest alternative: [career-ops](https://github.com/career-ops-hq/career-ops), a local AI-CLI job search kit with broad scope.
NextJob Coach differs by focusing only on interview prep for one offer, in the browser, with graded quiz history.

## 2. MVP scope

### Must have

1. **Profile (CV)** — paste and edit the CV as plain text. A recruitment cannot be created without a CV.
2. **Recruitment + initial questions** — paste a job offer, pick seniority; the LLM generates ~10 questions
   with model answers in categories `OFFER` and `GAP`.
3. **Recruitment detail** — question list filtered by category; "Generate more" adds a batch without duplicates.
4. **Study mode** — one question at a time, answer revealed on demand, next / previous.
5. **Quiz mode** — user types an answer, the LLM returns a verdict (`GOOD` / `PARTIAL` / `WRONG`) and short
   feedback; every attempt is stored and shown as history.
6. **Sign-in** — login with Google or GitHub (OAuth2, no own passwords); each user sees only their own CV,
   recruitments and quiz history.

### Not now

- My Account page (profile settings, account deletion) — sign-in only in the MVP
- Plugin / skill version or local bring-your-own-key mode (e.g. a free Claude plugin using the user's own subscription) — revisit after M3
- `GENERAL` category — general questions based on a specialization from the profile (or derived from the CV)
- Follow-up questions in Study mode (chat with the LLM about the current question)
- CV upload as PDF
- Curated question bank from public GitHub repos as generation context (check each repo's license first)
- Polish UI translation (UI is built i18n-ready, ships in English) — see open decisions

### Core concepts

- **Profile** — the user's CV as plain text. One per user. Used as context for every generation.
- **Recruitment** — one job offer the user is applying for (code: `Recruitment`, table `recruitment`).
  Holds the offer text, the chosen seniority level and its own list of questions.
- **Seniority** — Junior / Mid / Senior (maybe Lead later). Changes the depth of questions and answers.
- **Question** — question text + model answer + category, generated together in one LLM call.
  Written in the language of the job offer.
  - `OFFER` — topics required by the offer
  - `GAP` — topics from the offer that are missing or weak in the CV
- **Quiz answer** — one attempt at one question: user's answer, verdict, feedback, timestamp.

## 3. Main user flow

1. **Sign in** — user logs in with Google or GitHub.
2. **Profile** — user pastes their CV once and saves it.
3. **Recruitments** — list of recruitments (title, company, seniority, number of questions).
   "New recruitment": paste offer text, pick seniority → ~10 questions with answers are generated.
4. **Recruitment detail** — browse questions by category (`OFFER` / `GAP`), "Generate more" when needed,
   enter Study or Quiz mode.
5. **Study mode** — read question, reveal answer, next / previous.
6. **Quiz mode** — answer hidden, user types an answer, gets verdict + feedback (what was good, what was missing);
   each question shows its previous attempts (answer, verdict, feedback, date).

## 4. Stack & architecture

| Area | Decision |
|---|---|
| Frontend | Angular 22 standalone, Nx 23 monorepo, Tailwind CSS v4, spartan/ui |
| Backend | Spring Boot 4, Java 21, Maven, REST API |
| Auth | Spring Security OAuth2 login (Google + GitHub), session cookie; no own password storage |
| LLM client | Spring AI 2.x, called from the backend only (never from the browser) |
| Database | PostgreSQL 16 |
| Deployment | Docker Compose (frontend/nginx + backend + postgres) on a VPS, domain nextjobcoach.dev / .pl |
| Config | Environment variables only; no keys in the repo |
| Language | UI in English, built i18n-ready; generated content in the language of the offer |
| Planning | Changes go through OpenSpec (`openspec/`) based on this file |

### Open decisions

| Decision | Recommendation |
|---|---|
| LLM provider / model | Start with one cheap, fast model behind Spring AI (e.g. Claude Haiku); test it on 3 real offers, switch only if quality is poor. Provider change = config change. |
| Generation limits | 10 questions per initial batch, 5 per "Generate more", max 50 questions per recruitment, 1 LLM call per quiz attempt. Max offer + CV input ~15k characters. |
| Polish UI | Decide after M3 based on tester feedback; i18n-ready structure from day one. |

## 5. Roadmap

| Milestone | Date | Done means… |
|---|---|---|
| M1 — Spec ready | 21.12.2026 | This SPEC.md is merged in the repo, open decisions have an owner's answer, repo `nextjob-coach` is the single source of truth. |
| M2 — Main flow works locally | 11.01.2027 | On a local machine: user signs in → CV saved → recruitment created → ~10 questions generated by a real LLM → Study and Quiz mode work, quiz attempts stored in PostgreSQL. |
| M3 — Deployed | 01.02.2027 | App runs on the domain over HTTPS via Docker Compose, and 3 testers have each created at least one recruitment and done a quiz. |

## 6. Promotion plan

- **Now → M3:** build in public on Substack (nuszkiewicz.substack.com), roughly one post per milestone;
  each post gets a short LinkedIn version.
- **After M3:** share in developer groups on Facebook and Reddit, with a link to the live app and a request for feedback.
- **Content angle:** the product itself + the AI engineering experiment behind it (spec-driven flow, LLM generation and evaluation).

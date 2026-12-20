# NextJob Coach — Brief

Interview preparation for developers and IT specialists, tailored to one job offer and the user's CV.

> Factory step 1 (Brief). Source of truth for problem, users, features and scope.
> Changes are proposed first and merged only after the owner's "ok".
> Visual style lives in `docs/design.md`. Technical changes go through OpenSpec (`openspec/`).

## 1. Problem

Developers applying for a specific job prepare with generic question lists that ignore both the offer
and their own CV, so they waste time on irrelevant topics and miss their real gaps.
NextJob Coach takes one job offer and the user's CV and generates focused questions with model answers,
split into what the offer requires and where the CV is weak.

Nearest alternative: [career-ops](https://github.com/career-ops-hq/career-ops), a local AI-CLI job search kit with broad scope.
NextJob Coach differs by focusing only on interview prep for one offer, in the browser, with graded quiz history.

## 2. Target users

- **Primary:** a software developer / IT specialist with a concrete interview coming up (first user: the author).
- **Secondary (after launch):** other IT roles (QA, DevOps, analysts) using the same flow.

## 3. Core concepts

- **Profile** — the user's CV as plain text. One per user. Used as context for every generation.
- **Recruitment** — one job offer the user is applying for. Holds the offer text, the chosen seniority and its own questions.
- **Seniority** — Junior / Mid / Senior. Changes the depth of questions and answers.
- **Question** — question text + model answer + category, generated together in one LLM call, in the language of the offer.
  - `OFFER` — topics required by the offer
  - `GAP` — topics from the offer that are missing or weak in the CV
- **Quiz answer** — one attempt at one question: user's answer, verdict (`GOOD` / `PARTIAL` / `WRONG`), feedback, timestamp.

## 4. Main user flow

1. **Sign in** with Google or GitHub.
2. **Profile** — paste the CV once and save it.
3. **Recruitments** — list (title, company, seniority, number of questions); "New recruitment": paste offer, pick seniority → ~10 questions.
4. **Recruitment detail** — browse questions by category, "Generate more", enter Study or Quiz mode.
5. **Study mode** — read question, reveal answer, next / previous.
6. **Quiz mode** — type an answer, get verdict + feedback; see previous attempts per question.

## 5. Features (MVP) with acceptance criteria

| # | Feature | Done when… |
|---|---|---|
| F1 | Sign-in | The user signs in with Google or GitHub and sees only their own CV, recruitments and quiz history. |
| F2 | Profile (CV) | The user pastes and saves a CV as plain text; a recruitment cannot be created without it. |
| F3 | Recruitment + initial questions | The user pastes an offer, picks seniority and gets ~10 questions with model answers tagged `OFFER` / `GAP`. |
| F4 | Recruitment detail | The user filters questions by category, and "Generate more" adds a batch without duplicates. |
| F5 | Study mode | The user goes through questions one at a time, reveals the answer on demand, next / previous. |
| F6 | Quiz mode | The user types an answer, gets `GOOD` / `PARTIAL` / `WRONG` + short feedback, and sees past attempts per question. |

## 6. Out of scope (not now)

- My Account page (profile settings, account deletion)
- Plugin / skill version or local bring-your-own-key mode — revisit after launch
- `GENERAL` category (questions based on a specialization from the profile)
- Follow-up questions in Study mode (chat with the LLM about the current question)
- CV upload as PDF
- Curated question bank from public GitHub repos as generation context (check licenses first)
- Polish UI translation (UI is i18n-ready, ships in English) — decide after launch

## 7. Stack notes & open decisions (project-specific)

### Stack deviations from the factory preset

| Area | Factory v0.1 | This project | Status |
|---|---|---|---|
| Java | 25 LTS | 21 | **Open — owner decides** |
| PostgreSQL | 18 | 16 | **Open — owner decides** |
| Web server | Caddy 2 | nginx (frontend container) | **Open — owner decides** |
| Deploy | develop→dev, main→prod via GHCR + `update.sh` | Docker Compose on a VPS | **Open — owner decides** |
| LLM client | not in preset | Spring AI 2.x, backend only | Decided |
| Auth | not in preset | Spring Security OAuth2 (Google + GitHub), session cookie | Decided |

### Open decisions

| Decision | Recommendation |
|---|---|
| LLM provider / model | One cheap, fast model behind Spring AI; test on 3 real offers, switch only if quality is poor. |
| Generation limits | 10 per initial batch, 5 per "Generate more", max 50 per recruitment, 1 LLM call per quiz attempt, input ~15k chars. |
| Polish UI | After launch, based on tester feedback. |

# NextJob Coach — MVP Spec

Interview preparation for programmers / IT roles, tailored to one job offer and the user's CV.

## Core concepts

- **Profile** — the user's CV as plain text. One per user. Used as context for every generation.
- **Recruitment** — one job offer the user is applying for (code: `Recruitment`,
  table `recruitment`). Holds the offer text, the chosen seniority level and its own list of questions.
- **Seniority** — Junior / Mid / Senior (maybe Lead later). Changes the depth of questions and answers.
- **Question** — question text + model answer + category. The answer is generated together
  with the question, in the same LLM call. Questions and answers are written in the language
  of the job offer (the UI itself stays English).
  - `OFFER` — topics required by the offer
  - `GAP` — topics from the offer that are missing or weak in the CV
- **Quiz answer** — one attempt at one question: the user's answer, the LLM verdict (`GOOD` / `PARTIAL` / `WRONG`), feedback
  and a timestamp. Stored, so the user can see their history.

## Views

### 1. Profile (CV)
Paste CV as plain text, edit it later. A recruitment cannot be created without a CV.

### 2. Recruitments
List of recruitments (title, company, seniority, number of questions).
"New recruitment": paste offer text, pick seniority → the LLM generates ~10 initial questions with answers.

### 3. Recruitment detail
Question list grouped or filtered by category (`OFFER` / `GAP`). "Generate more" adds a new batch
without duplicating existing questions. Entry points to Study and Quiz mode.

### 4. Study mode
One question at a time, answer revealed on demand, next / previous navigation.

### 5. Quiz mode
One question at a time, answer hidden, next / previous navigation. The user types an answer,
the LLM evaluates it against the question and the model answer and returns a verdict and short
feedback (what was good, what was missing). Every attempt is stored.
Each question shows its previous attempts (answer, verdict, feedback, date).

### 6. My Account
Deferred — one pre-created user, no auth.

## Later (not in MVP)

- `GENERAL` category — general questions based on a specialization chosen in the profile
  (or derived from the CV), independent of a specific offer
- Follow-up questions in Study mode (chat with the LLM about the current question)
- CV upload as PDF
- Curated question bank collected from public GitHub repos (one common format), used as
  inspiration / context for generation — check each repo's license first

## Open questions (to settle during planning)

- LLM provider and model — client library is Spring AI 2.x (provider-agnostic, works with Spring Boot 4);
  start with a cheap model and compare quality on a few real offers
- Limits on generation (questions per batch, cost control)

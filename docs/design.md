# NextJob Coach — Design

> Factory step 2 (Design). Short style guide. Input: 2–5 references + a few words on the mood.
> STATUS: skeleton — references and mood still needed from the owner.

## References

| # | Link / screenshot | What to take from it |
|---|---|---|
| 1 | _TBD_ | |
| 2 | _TBD_ | |

## Mood

_TBD (e.g. calm, focused, "study app", not "corporate HR")._

## Colors

Current state: spartan/ui default neutral theme (copied from cook-less), light + dark tokens in
`frontend/apps/web/src/styles.css`. No brand color yet.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--primary` | TBD | TBD | Main actions |
| `--background` / `--foreground` | neutral default | neutral default | Page |
| Verdict `GOOD` | TBD (green) | | Quiz result |
| Verdict `PARTIAL` | TBD (amber) | | Quiz result |
| Verdict `WRONG` | TBD (red, = `--destructive`) | | Quiz result |
| Category `OFFER` / `GAP` | TBD | | Badges |

## Typography

Current: system font stack (`--font-sans`). Decide: keep system stack or pick one web font.
Long model answers need comfortable reading: body ~16px, line-height ~1.6, max width ~70ch.

## Components (spartan/ui)

| Need | Component |
|---|---|
| Actions | Button |
| CV / offer / quiz answer input | Textarea |
| Recruitments list | Card or Table |
| Category filter | Tabs or Toggle group |
| Category, verdict, seniority | Badge |
| Generating questions | Spinner / Skeleton |
| Errors (LLM failure) | Alert / Toast |

## Layout & i18n

- One top bar (logo, Recruitments, Profile, sign out), single content column.
- All UI strings through the i18n layer from day one; ship English only.

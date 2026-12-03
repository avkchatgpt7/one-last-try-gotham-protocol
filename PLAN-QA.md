# One Last Try plan and catalogue validation

## Campaign structure

- Campaign dates: **3–27 December 2026** (25 calendar days/levels).
- Part 1: Levels 1–10 (3–12 December).
- Part 2: Levels 11–25 (13–27 December), gated until all Part 1 subject tasks and subject triage items are complete.
- Subjects: Anatomy, Bulgarian, Internal Organs & Histology, Microbiology, Neuroanatomy and Social Medicine.

## Task counts

| Subject | Individually checkable tasks |
|---|---:|
| Anatomy | 556 |
| Bulgarian | 319 |
| Internal Organs & Histology | 296 |
| Microbiology | 417 |
| Neuroanatomy | 505 |
| Social Medicine | 187 |
| **Total** | **2,280** |

The catalogue has 150 subject-level slots (6 × 25). It includes per-topic theory, numbered practicals, slide identifications, tests, language work, diagrams, revision and other planned activities represented in the source plan. The daily triage checkbox for each subject is separate from the task total; linked recall exams can satisfy their corresponding triage item.

## Stable IDs and save model

Each catalogue task has a unique ID stored in `src/data/oneLastTry.json`. The reducer accepts catalogue IDs, keeps per-task completion and removal timestamps, and applies the Part 1 prerequisite in both task toggles and level navigation. Neuroanatomy theory completion still requires its three assessment gates. Existing XP, ranks, streaks, badges, notes and records remain enabled.

Same-version cloud saves merge by task ID and latest explicit action. An uncheck is saved as a removal timestamp so a stale completion from another device cannot reappear. Row-level security in `supabase/schema.sql` scopes each cloud save to its authenticated owner.

## Verification status

- Static data checks: 6 subjects, 25 levels per subject, 2,280 task records, 2,280 unique IDs, no empty subject levels, and valid task fields.
- Production build, TypeScript check, task/gate logic checks, sync conflict checks and static-site archive integrity check passed; see `VERIFICATION.md`.
- Cloud architecture: source and SQL schema reviewed. No GitHub repository, Netlify site, Supabase project, deployment, or live multi-device sync is claimed as configured. Use the setup guide's device-to-device check after configuration.

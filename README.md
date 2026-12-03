# Gotham Protocol — One Last Try

A local-first, Batman-themed study campaign for **3–27 December 2026**, across six subjects: Anatomy, Bulgarian, Internal Organs & Histology, Microbiology, Neuroanatomy and Social Medicine.

## Run locally

```sh
npm ci
npm run dev
```

Build the Netlify site with `npm run build`; the publish folder is `dist`. Deployment and cloud sync are not configured by this project ZIP. Follow [ONE-LAST-TRY-SETUP.md](./ONE-LAST-TRY-SETUP.md) to create the new GitHub, Netlify and Supabase projects.

## Campaign and task catalogue

- The existing Gotham Protocol interface and design assets remain in place: layout, artwork, colours, typography, animations, sound, navigation, controls and home-screen icon are retained.
- The campaign has 25 levels dated 3–27 December 2026. Part 1 is Levels 1–10; Part 2 is Levels 11–25 and remains locked until every Part 1 subject task and daily triage item is complete.
- The One Last Try plan is represented across all six subjects. Each task has a stable, subject-prefixed ID and an individual completion state. Topics, practicals, slide work, exams and planned drills remain separate items.
- The catalogue contains **2,280 subject tasks**. The six-subject daily triage is additional: up to 150 triage checkboxes across the campaign, with linked recall assessments automatically satisfying the corresponding triage item.
- XP, ranks, streaks, badges, neuroanatomy three-gate assessments, field notes, focus timer and campaign records remain part of the existing game system.

## Controls and local saving

Enter starts or resumes. Keys 1–6 switch subjects, left/right change level, F toggles the focus timer, M toggles sound and P pauses. Escape closes a dialog or pauses. Progress is saved in this browser on this device. The new save key is `one-last-try-20261203-v4`; old campaign history and only unambiguous old task references are migrated.

## Cloud architecture

The app calls Supabase Auth and the Supabase REST API directly. A per-account row in `public.gotham_saves` stores the save JSON; row-level security limits access to the signed-in user. Updates upload after a one-second debounce and remote state is checked every 12 seconds. Task completions and unchecks merge using stable IDs and timestamped removal markers. To sync, all devices need the same deployed site and the same Supabase account. This ZIP alone does not provide a deployed site or configured/live sync.

See [ONE-LAST-TRY-SETUP.md](./ONE-LAST-TRY-SETUP.md) for precise setup and cross-device verification steps.

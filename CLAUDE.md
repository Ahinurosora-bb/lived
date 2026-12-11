# CLAUDE.md — LIVED

Read this at the start of every session. The full product spec is in `plan.md`. Follow it.

## What we're building
LIVED: a mobile app that turns self-help books into 14-day personal learning programmes.
Daily loop: Learn → Reflect → Do (morning) and Report (evening), then the AI coach adapts the next day.
Rule: fixed learning objectives, personalised exercises.

## Who I am
A student building this with Claude Code. Explain what you changed in plain language, keep steps small, and tell me exactly how to test each change on my phone.

## Tech stack
- Expo (latest SDK) + React Native + TypeScript + Expo Router
- Local-first storage on the device (no accounts yet)
- Test only in Expo Go on my phone. Only use libraries that work inside Expo Go
- Local notifications are how Lumi, the mascot, reaches me outside the app (Expo Notifications)
- Not in scope: home-screen widget
- AI coach behind ONE interface: `coach.generate(task, input) → validated JSON`
  - For now: a fake coach that returns sample responses
  - Later: a server function (Supabase Edge Function or Cloudflare Worker) with the API key
  - NEVER put API keys in the app

## Folders
- `plan.md` — product spec (source of truth for features and screens)
- `DESIGN.md` — visual design system exported from Stitch (source of truth for look)
- `design/stitch/` — Stitch screens (`code.html` per screen); match these when building a screen. Their bottom bar shows the old tabs: follow rule 2 instead
- `content/` — book Teaching Blueprints and 14-day plans as JSON (generated from the PDFs)
- `sources/` — book PDFs, local only. Never commit, never read into the app, never quote at length.

## Mascot
Lumi, an original book fairy (see DESIGN.md). Artwork: `design/stitch/lived_mascot_exploration/screen.jpeg`. Never base her on an existing character or brand.

## Rules
1. Work one milestone at a time. Don't start the next until I confirm the current one works.
2. Navigation: 4 tabs (Today, Books, Progress, Me). The Journal is a sub-screen opened from Progress, not a tab. SOS is a button on Today, not a tab.
3. Respect the daily time budget: morning lesson ≤5 min, evening report ≤3 min.
4. Never rewrite or overwrite the user's journal text.
5. Streaks, progress, stats, reminders and scheduling are plain code, not AI.
6. All AI output is JSON validated against a schema (use zod). If a call fails, fall back to the plan's default content.
7. Book content in the app is in original wording. Label exercises "From the book" or "LIVED exercise".
8. Use colours, fonts and spacing only from DESIGN.md, through `src/theme`. Where plan.md section 7 differs, DESIGN.md wins.
9. Keep the code simple and readable; prefer small components named as in plan.md section 8.
10. After each milestone: run the app, fix errors, and give me a short "how to test" checklist.

## Milestones
1. Skeleton: Expo app, 4 tabs, theme tokens, placeholder screens
2. Content: load book plans from `content/`, book selection, Today shows the right day
3. Lesson flow: Learn → Reflect → Do, journal entries saved locally
4. Evening report + fake coach + Coach's Note
5. Progress tab: curriculum path, "things done over days" graph, streak, and the Journal sub-screen
6. Real AI coach via server function
7. Discovery interview + Reader Profile (viewable later in Me)
8. Reminders (settings in Me), SOS, weekly review, mascot moods

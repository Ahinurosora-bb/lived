# LIVED

**Don't just read it. Live it.**

LIVED turns self-help books into personalised 14-day programmes. Instead of finishing a book and forgetting it, you practise one idea a day:

- **Morning (≤5 min):** Learn one idea → Reflect on your own life → Do one small action (≤10 min)
- **Evening (≤3 min):** Report what actually happened: Done, Partly or Skipped
- **Lumi**, an original book-fairy mascot, keeps you company and gives a streak with gentle reminders. She is never guilt-tripping.

Built for the **Claude Student Builds** showcase.

## Screenshots

From first launch to your journal: Lumi gets to know you, builds a 14-day path, and turns each day into one idea and one small action.

**1 · Getting started**

| Welcome | Your name | Why this book | A real moment |
|:---:|:---:|:---:|:---:|
| <img src="docs/screens/01-welcome.png" width="180"> | <img src="docs/screens/02-name.png" width="180"> | <img src="docs/screens/03-why-this-book.png" width="180"> | <img src="docs/screens/04-a-moment.png" width="180"> |

**2 · Lumi gets to know you**

| Hardest part | Real progress | Field notes | Your 14 days |
|:---:|:---:|:---:|:---:|
| <img src="docs/screens/05-hardest-part.png" width="180"> | <img src="docs/screens/06-real-progress.png" width="180"> | <img src="docs/screens/07-field-notes.png" width="180"> | <img src="docs/screens/08-your-path.png" width="180"> |

**3 · A day with LIVED**

| Reminders | Today | Reflect | One action |
|:---:|:---:|:---:|:---:|
| <img src="docs/screens/09-reminders.png" width="180"> | <img src="docs/screens/10-today.png" width="180"> | <img src="docs/screens/11-reflect.png" width="180"> | <img src="docs/screens/12-one-action.png" width="180"> |

**4 · Seeing your progress**

| Path | Graphs | Journal | You & Lumi |
|:---:|:---:|:---:|:---:|
| <img src="docs/screens/13-learning-path.png" width="180"> | <img src="docs/screens/14-graphs.png" width="180"> | <img src="docs/screens/15-journal.png" width="180"> | <img src="docs/screens/16-me.png" width="180"> |

## Launch books

| Book | Programme |
|---|---|
| *Atomic Habits*, James Clear | 14 days |
| *The Psychology of Money*, Morgan Housel | 14 days (educational only, not investment advice) |
| *The Subtle Art of Not Giving a F\*ck*, Mark Manson | 14 days |
| *How to Break Up with Your Phone*, Catherine Price | 14 days |

All 56 lessons are written in original wording. Each one cites the chapter or section of the book it draws on. No book text and no book files are included in this repo.

## Status

This is a **working build** for Expo Go. Every feature below runs on the phone, without a server.

**Working now**
- 4 tabs: Today, Books, Progress, Me
- Lesson flow with Learn, Reflect and Do steps for all 56 lessons
- Evening report (Done / Partly / Skipped)
- Lumi's Coach's Note, which adjusts tomorrow's action based on what you report
- Streak with a weekly freeze, and Lumi's moods (never guilt-tripping)
- Progress graphs: things done over days, completion rate, 7-day rolling average, time vs budget
- Journal inside Progress
- Discovery interview and Reader Profile
- SOS button on Today, with different questions for each book
- Weekly diary and Lumi's weekly letter
- Local reminders (max 3 a day, with quiet hours)
- Dark theme for The Psychology of Money
- Short-on-time mode, milestone stamps and a final page for each finished book
- Add your own book from pasted notes
- Answers saved on the phone as you type
- Theme and Lumi artwork from the design system

**What won't be included (for now)**
- **Real AI coach:** this needs a server and an API key. Until then, the coach uses simple built-in rules behind a swappable `coach.generate()` interface, and no API keys are stored in the app.
- **Accounts or a server:** no cloud sync or accountability partner. Everything stays on your phone.
- **Later additions:** PDF or photo import, more books and longer programmes.

## Run it

You need [Node.js](https://nodejs.org) (LTS) and the **Expo Go** app on your phone.

```bash
git clone https://github.com/Ahinurosora-bb/lived.git
cd lived
npm install
npx expo start
```

Scan the QR code with your phone (Camera app on iPhone, Expo Go on Android). Your phone and computer must be on the same Wi-Fi. If they can't connect, use `npx expo start --tunnel`.

If Expo Go says you need to be signed in, run `npx expo login` and sign in to the same account in Expo Go.

To try several days quickly, open **Me → Testing only → Jump to tomorrow**. It only appears while developing.

Check the code with `npx tsc --noEmit` (types) and `npm test` (streak, progress, reminder, coach and own-book rules).

## Connecting a real coach later

Every screen asks for coaching through `coach.generate(task, input)`. To replace the built-in rules with a real AI:

1. Make a small server function that keeps the API key secret and limits who can call it.
2. It receives `POST { "task": "...", "input": { ... } }` and returns the JSON described in `src/coach/types.ts`. The tasks are `adapt`, `followUp`, `profile` and `weeklyReview`.
3. Create a `.env` file containing `EXPO_PUBLIC_COACH_URL=https://your-server`, then restart Expo.

Every answer is checked. If the server is slow, offline or wrong, the built-in rules answer instead. **Never put an API key in the app or in an `EXPO_PUBLIC_` variable**, because anyone can read those.

## Tech

Expo (React Native), TypeScript, Expo Router, and local-first storage.

## Project files

| File | What it is |
|---|---|
| `plan.md` | Product blueprint: screens, learning design and success measures |
| `DESIGN.md` | Design system exported from Google Stitch |
| `CLAUDE.md` | Build rules and milestones for Claude Code |
| `content/` | The four 14-day programmes (JSON) |
| `design/stitch/` | Stitch screen designs and mockups |

## How it was made

- **Planning:** ChatGPT and Claude
- **UI design:** Google Stitch
- **Building:** Claude Code

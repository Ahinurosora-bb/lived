# LIVED

**Don't just read it. Live it.**

LIVED turns self-help books into personalised 14-day programmes. Instead of finishing a book and forgetting it, you practise one idea a day:

- **Morning (≤5 min):** Learn one idea → Reflect on your own life → Do one small action (≤10 min)
- **Evening (≤3 min):** Report what actually happened: Done, Partly or Skipped
- **Lumi**, an original book-fairy mascot, keeps you company and gives a streak with gentle reminders. She is never guilt-tripping.

Built for the **Claude Student Builds** showcase.

## Screenshots

A day with LIVED: choose a book, live one idea, report back, and Lumi adapts tomorrow.

| Choose a book | Morning: today's lesson | One small action | Evening check-in |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/01-books.png" width="200"> | <img src="docs/screenshots/02-today.png" width="200"> | <img src="docs/screenshots/03-lesson-action.png" width="200"> | <img src="docs/screenshots/04-evening-checkin.png" width="200"> |

| Evening report | Coach's Note: Lumi adapts tomorrow | Your path | You & Lumi |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/05-evening-report.png" width="200"> | <img src="docs/screenshots/06-coach-note.png" width="200"> | <img src="docs/screenshots/07-progress.png" width="200"> | <img src="docs/screenshots/08-me.png" width="200"> |

## Launch books

| Book | Programme |
|---|---|
| *Atomic Habits*, James Clear | 14 days |
| *The Psychology of Money*, Morgan Housel | 14 days (educational only, not investment advice) |
| *The Subtle Art of Not Giving a F\*ck*, Mark Manson | 14 days |
| *How to Break Up with Your Phone*, Catherine Price | 14 days |

All 56 lessons are written in original wording. Each one cites the chapter or section of the book it draws on. No book text and no book files are included in this repo.

## Status

This is an **early working build**, under active development.

**Working now**
- 4 tabs: Today, Books, Progress, Me
- Lesson flow with Learn, Reflect and Do steps for all 56 lessons
- Evening report (Done / Partly / Skipped)
- Lumi's Coach's Note, which adjusts tomorrow's action based on what you report
- Streak with a weekly freeze, and Lumi's moods (never guilt-tripping)
- Progress graphs: things done over days, completion rate, 7-day rolling average, time vs budget
- Journal inside Progress
- Discovery interview and Reader Profile
- SOS button on Today
- Answers saved on the phone as you type
- Theme and Lumi artwork from the design system

**In progress**
- Weekly review
- Local reminders (max 3 a day)
- Dark theme for The Psychology of Money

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

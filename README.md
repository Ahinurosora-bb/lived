# LIVED

A mobile app that turns self-help books into 14-day personal learning programmes.

> Some books change the way you think. Let's change the way you live.

Each day takes about 5 to 8 minutes:

1. **Learn** one idea from the book.
2. **Reflect** on one question, in your own words.
3. **Do** one small action in real life.
4. **Report** in the evening: Done, Partly or Skipped.

Lumi, a small book fairy, then writes a Coach's Note and fits tomorrow's action to what really happened. The learning goal never changes, only the exercise does.

## What's inside

- **Four programmes**: *Atomic Habits*, *How to Break Up with Your Phone*, *The Psychology of Money* (dark theme) and *The Subtle Art of Not Giving a F\*ck*
- **Discovery interview** and a Reader Profile you can correct
- **Coach's Note** after every report, and a lasting tip after Day 3
- **Streak** with one automatic freeze a week
- **Progress**: learning path, "Things done over days", 7-day average, rates and time against the 8-minute budget
- **Journal** with search and filters, a weekly diary and Lumi's weekly letter
- **SOS**: three quick questions for a difficult moment, different for each book
- **Reminders**: local notifications, at most 3 a day, never during quiet hours
- **Short on time** mode, milestone stamps and a final page for each finished book
- **Add your own book** from pasted notes

## Run it

You need [Node.js](https://nodejs.org) (a current LTS version) and the **Expo Go** app on your phone.

```bash
git clone https://github.com/Ahinurosora-bb/lived.git
cd lived
npm install
npx expo start
```

Keep the phone and computer on the same Wi-Fi. Then scan the QR code with the iPhone Camera app, or from inside Expo Go on Android.

- **"You need to be signed in"**: run `npx expo login`, and sign in to the same account in Expo Go.
- **The phone can't connect**: try `npx expo start --tunnel`.
- **Something looks out of date**: run `npx expo start --clear`.

To test several days quickly, open **Me → Testing only → Jump to tomorrow**. It only appears while developing.

## Check the code

```bash
npx tsc --noEmit   # types
npm test           # streak, progress, reminders, coach and own-book rules
```

## How it's built

Expo, React Native, TypeScript and Expo Router. Everything is saved on the phone; there are no accounts.

| Folder | What it holds |
|---|---|
| `src/app/` | Screens |
| `src/components/` | Shared pieces of the interface |
| `src/lib/` | Plain rules: streak, statistics, reminders, dates |
| `src/state/` | Saved data and the current theme |
| `src/coach/` | The coach |
| `src/theme/` | Colours, fonts and spacing from `DESIGN.md` |
| `content/` | The four programmes, in original wording |
| `design/stitch/` | Design references |

`plan.md` is the product spec and `DESIGN.md` is the visual system.

## The coach

Every screen asks for coaching through one function: `coach.generate(task, input)`.

Today a **fake coach** answers. It uses simple word rules on the phone, with no internet and no AI. To use a real one later:

1. Make a small server function (for example a Supabase Edge Function) that keeps the API key secret.
2. It receives `POST { "task": "...", "input": { ... } }` and returns the JSON described in `src/coach/types.ts`. The tasks are `adapt`, `followUp`, `profile` and `weeklyReview`.
3. Create a file called `.env` containing `EXPO_PUBLIC_COACH_URL=https://your-server`, and restart Expo.

Every answer is checked. If the server is slow, offline or wrong, the plan's own content is used.

**Never put an API key in this app or in an `EXPO_PUBLIC_` variable.** Anyone can read those. The server should also limit who can call it, so nobody else can use up your key.

## Not built yet

- A real AI coach (needs a server and a key)
- PDF and photo import for your own book
- Accounts, cloud sync and an accountability partner
- 28 and 42-day programmes

## Notes

The lessons are written in original wording and are not a replacement for the books. LIVED is not affiliated with their authors or publishers. Money lessons are educational, not financial advice. LIVED is not a medical or crisis service.

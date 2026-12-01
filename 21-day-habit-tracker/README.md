# 21-day habit tracker

Build one habit in 21 days. Every check-in is a commit, and the streak card below updates itself, GitHub-style.

<!-- TRACKER:START -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/streak-dark.svg">
    <img alt="Read 10 pages: 0 of 21 days done, current streak 0, longest 0" src="assets/streak-light.svg" width="760">
  </picture>
</p>

**Day 1 of 21** — Not checked in yet  
Habit: **Read 10 pages**

> Every streak starts with one square. Today you fill the first.

<p align="center"><a href="../../actions/workflows/habit.yml"><b>Check in for today</b></a> (Run workflow, then Run workflow again)</p>

<details>
<summary>All 21 days and their quotes</summary>

| Day | Date | Status | Quote |
|---:|---|:---:|---|
| 1 | Dec 1 | ⏳ | Every streak starts with one square. Today you fill the first. |
| 2 | Dec 2 | ▫️ | Showing up twice is how an experiment becomes a habit. |
| 3 | Dec 3 | ▫️ | Motivation got you here. Routine will keep you here. |
| 4 | Dec 4 | ▫️ | Small and daily beats big and occasional. |
| 5 | Dec 5 | ▫️ | You don’t need a perfect day, only a completed one. |
| 6 | Dec 6 | ▫️ | The hard part was deciding. You already decided. |
| 7 | Dec 7 | ▫️ | One full week. That row of green is proof, not luck. |
| 8 | Dec 8 | ▫️ | Week two begins. The novelty has faded, and this is where the habit is really built. |
| 9 | Dec 9 | ▫️ | Resistance is loudest right before it gives up. |
| 10 | Dec 10 | ▫️ | Don’t negotiate with the habit. Just do the next small piece. |
| 11 | Dec 11 | ▫️ | Each check mark is a small piece of evidence about who you are. |
| 12 | Dec 12 | ▫️ | Tired days count the same. Do a smaller version and keep the chain. |
| 13 | Dec 13 | ▫️ | Two weeks are almost behind you. Your future self is already grateful. |
| 14 | Dec 14 | ▫️ | Fourteen days. What once felt forced now feels familiar. |
| 15 | Dec 15 | ▫️ | If you slipped yesterday, today is the repair. Come back without guilt. |
| 16 | Dec 16 | ▫️ | Progress is quiet. Trust the squares when you can’t yet feel the change. |
| 17 | Dec 17 | ▫️ | You’re closer to the finish than the start. Keep your pace. |
| 18 | Dec 18 | ▫️ | Boredom is a sign the habit is becoming automatic. |
| 19 | Dec 19 | ▫️ | Three days left. Don’t coast; finish the way you began. |
| 20 | Dec 20 | ▫️ | Tomorrow completes the set. Tonight, lay out what you’ll need. |
| 21 | Dec 21 | ▫️ | Twenty-one squares, one new habit. You are now someone who does this. |

</details>
<!-- TRACKER:END -->

## How it works

- **Check in daily:** open the **Actions** tab, pick **Habit tracker**, press **Run workflow**. It logs today in `data/checkins.json`, redraws the streak card, and commits.
- **Deeper green = longer streak.** 1–2 days, 3–6, 7–13, 14+.
- **A new quote every day** from `quotes.json` (one for each of the 21 days).
- **Miss a day?** The square stays grey and the streak resets. You can backfill: `python scripts/update.py --checkin --date 2026-12-03`.

## Set it up (2 minutes)

1. Create a new **public** repo and upload everything in this folder (keep the `.github` folder).
2. Edit `habit.json`: your habit, your start date, your [timezone](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones).
3. Go to **Settings → Actions → General → Workflow permissions** and choose **Read and write permissions**.
4. Run the workflow once from the Actions tab. The card above comes alive.

Prefer the terminal?

```bash
python scripts/update.py --checkin
git add -A && git commit -m "check-in" && git push
```

## Show it on your GitHub profile

Copy the tracker block (the `<picture>` tag) into your profile repo's README and point `srcset` / `src` to the raw URLs of `assets/streak-dark.svg` and `assets/streak-light.svg` in this repo.

## Optional: web version

`docs/index.html` is a standalone interactive tracker. Turn on **Settings → Pages → Deploy from a branch → /docs** to host it. It saves progress in your browser only and is separate from the repo check-ins.

## Customise

- Change the quotes in `quotes.json` (keep 21).
- Streak card colours and layout live in `scripts/update.py`.
- Change the daily refresh time in the `cron` line of `.github/workflows/habit.yml` (it runs in UTC).

> Twenty-one days is a strong start. Research suggests many habits take longer to feel automatic, so treat day 21 as a milestone, not a finish line.

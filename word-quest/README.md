# 🔤 Word Quest: a five-letter word game

A single-file word guessing game. Find the hidden five-letter word in six tries. Each guess shows which letters are right, which are in the wrong spot, and which aren't in the word.

## How to play

- 🟩 Green: right letter, right spot
- 🟨 Yellow: right letter, wrong spot
- ⬛ Gray: the letter isn't in the word
- Type with your keyboard or tap the on-screen keys. `Enter` submits, `Backspace` deletes.

## Features

- **Daily word:** everyone gets the same word each day, picked from the date
- **Random word:** unlimited practice rounds
- Streaks, win percentage and a guess-distribution chart (daily words only)
- A **Share** button that copies your result as emoji squares
- Correct handling of repeated letters
- Your daily progress is saved, so a refresh doesn't lose your game
- Works on phones and desktops
- Light and dark mode follow your system setting
- No build step, no dependencies, no tracking

## Run it

Open `index.html` in any modern browser.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and tick **Add a README file** (empty repos can fail on upload).
2. Upload `index.html` and `LICENSE`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a minute it is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

Everything lives in `index.html`:

- Answer words: the `WORDS` array (use lowercase five-letter words; the daily word cycles through them in order)
- Number of tries: the board is built for 6 rows in `build()`
- Colors: the CSS variables on `:root`

Note: guesses aren't checked against a dictionary, so any five letters are accepted.

## License

MIT. See [LICENSE](LICENSE).

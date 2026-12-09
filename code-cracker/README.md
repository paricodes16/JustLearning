# 🕵️ Code Cracker: a cipher puzzle game

A single-file code-breaking game. Decode secret messages, or switch to encode mode and write your own. Six levels of ciphers, hints, a cheat sheet and scoring.

## Levels

| Level | Cipher |
| --- | --- |
| 1. Shift | Caesar cipher, the shift is shown |
| 2. Hidden shift | Caesar cipher, find the shift with a live-decoding slider |
| 3. Mirror | Atbash: A↔Z, B↔Y, C↔X... |
| 4. Numbers | A=1 ... Z=26, words split by `/` |
| 5. Morse | Dots and dashes, words split by `/` |
| 6. Double lock | Shift, then reverse the whole message |

Solve 5 puzzles to clear a level and unlock the next.

## How it works

- **Decode mode:** crack the coded message and type the secret text.
- **Encode mode:** turn the plain message into code using the level's rule.
- **Scoring:** 100 points per puzzle, up to +50 for speed, −25 per hint, +25 if you don't open the cheat sheet.
- **Progress:** unlocked levels are saved in your browser.
- Press `Enter` to check your answer.

## Features

- Works on phones and desktops, no physical keyboard needed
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

- Secret messages: the `msgs` array
- Ciphers and levels: the `L` array (each level has `enc`, `dec` and `map`)
- Puzzles per level: the `solved>=5` check
- Colors: the CSS variables on `:root`

## License

MIT. See [LICENSE](LICENSE).

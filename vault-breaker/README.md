# 🔐 Vault Breaker: a cipher heist game

A single-file code-breaking game. Crack six vault doors before the alarm goes off. Decode secret messages, or switch to encode mode and write the code yourself.

## The six doors

| Door | Cipher | The idea |
| --- | --- | --- |
| 1. Binary | 8-bit ASCII | Each group of 8 bits is one letter |
| 2. Phone keys | Multi-tap keypad | `2`=A, `22`=B, `222`=C, `3`=D... |
| 3. Rail fence | Zigzag transposition | Top row of letters, then bottom row |
| 4. Vigenère | Repeating key word | Each letter is shifted by the next key letter |
| 5. Keyword | Keyword alphabet | The secret word starts the substitution alphabet |
| 6. Boss lock | Rail fence + shift | Two ciphers combined |

Open all 5 locks on a door to unlock the next one.

## How it works

- **Timer:** you get 90 seconds per puzzle. If time runs out, the alarm goes off and you lose a life.
- **Lives:** you have 3. Lose them all and you are caught, then you can retry the door.
- **Decode mode:** crack the code and type the secret message.
- **Encode mode:** turn the plain message into code using the door's rule.
- **Scoring:** 100 points per puzzle, up to +50 for speed, −25 per hint, +25 if you never open the cheat sheet.
- **Progress:** unlocked doors are saved in your browser.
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

- Secret messages: the `short` and `long` arrays
- Ciphers and doors: the `L` array (each door has `enc`, `dec`, a rule and a cheat sheet)
- Time per puzzle: the `LIMIT` value (in seconds)
- Lives and puzzles per door: `lives=3` and the `solved>=5` check
- Colors: the CSS variables on `:root`

## License

MIT. See [LICENSE](LICENSE).

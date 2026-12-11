# ⚡ Math Blitz: a 60-second mental math sprint

A single-file math game. Solve as many sums as you can before the clock runs out. Build combos, win bonus time, and beat your best score.

Made by **paricodes16**.

## How to play

- You have **60 seconds**.
- Type the answer. No Enter needed, it checks itself as soon as you've typed enough digits.
- Use your keyboard or the on-screen number pad.
- Every **5 correct answers in a row** adds **3 bonus seconds** and raises your combo (up to x5).
- A **wrong answer** costs **2 seconds** and resets your combo.
- The ⏭ button skips a question for **2 seconds**.

## Difficulty

| Level | Questions |
| --- | --- |
| Easy | Add and subtract, numbers up to 20 |
| Medium | Add and subtract up to 50, times tables up to 12 × 9 |
| Hard | Add and subtract up to 200, bigger times tables, and division |

Points per answer: `10 × level × combo`. Your best score is saved for each level in your browser.

## Features

- Three difficulty levels
- Combo multiplier, bonus time and pop-up scores
- Results screen with score, questions solved and accuracy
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

- Game length: the `DUR` value (in milliseconds)
- Question types and number ranges: the `gen()` function
- Bonus and penalty times: the `3000` and `2000` values in `input()`
- Colors: the CSS variables on `:root`

## License

MIT, © 2026 paricodes16. See [LICENSE](LICENSE).

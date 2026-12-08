# 🌧️ Letter Rain: a falling-letters typing game

A single-file typing arcade game. Letters and short words fall in colorful bubbles. Type them before they hit the ground, build combos, and survive rising levels.

## How to play

- Type the letter on a bubble to pop it.
- For words, type the first letter to lock on, then finish the word.
- You have 5 lives. Each bubble that lands costs one.
- Every 5 pops in a row raises your combo multiplier (up to x8). A wrong key resets it.
- Every 10 pops you level up and things get faster.

## Levels

| Levels | Letters |
| --- | --- |
| 1 to 3 | Home row |
| 4 to 6 | Home row and top row |
| 7+ | Full alphabet |
| 6+ | Short words also fall |

## Controls

| Key | Action |
| --- | --- |
| `Enter` or `Space` | Start the game |
| `Esc` | Pause or resume |

The game also pauses when you switch to another tab. A physical keyboard is needed.

## Features

- Combos, levels, particles and sound effects
- Best score saved in your browser
- Light and dark mode follow your system setting
- No build step, no dependencies, no tracking

## Run it

Open `index.html` in any modern browser.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and tick **Add a README file** (empty repos can fail on upload).
2. Upload `index.html` (and `LICENSE`).
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a minute it is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

Everything lives in `index.html`:

- Letter sets per level: the `sets` array
- Word list: the `words` array
- Speed and spawn rate: `vy` and the `S.spawn` value in the script
- Lives: the starting `lives` value in `reset()`
- Colors: the CSS variables on `:root` and the `cols` array

## License

MIT. See [LICENSE](LICENSE).

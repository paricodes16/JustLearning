# ⌨️ Zoomy Fingers: a fun typing trainer

A small, single-file touch-typing trainer. Type the glowing key, follow the finger colors, and watch your speed climb.

## Features

- Five lessons: home row, top row, bottom row, real words, and sentences
- On-screen keyboard colored by finger, with the next key highlighted
- Mistakes don't advance, so you build accurate habits
- Live words-per-minute and accuracy
- Best speed saved per lesson (counts only at 90%+ accuracy)
- Results screen with your three trickiest keys
- Light and dark mode follow your system setting
- No build step, no dependencies, no tracking

## Run it

Open `index.html` in any modern browser. A physical keyboard is needed.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `Esc` | Restart the current round |
| `Enter` | Start another round from the results screen |

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload these files.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute it is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

Everything lives in `index.html`:

- Lessons: the `L` array in the script (letter sets and lesson types)
- Word list and sentences: the `words` and `sents` variables
- Colors and finger colors: the CSS variables on `:root`
- Finger mapping: the `fing` object

## Tips for learning

- Keep your fingers on the home row; the bumps on F and J help you find it.
- Aim for accuracy first. Speed follows.
- Practice 10 to 15 minutes a day.

## License

MIT. See [LICENSE](LICENSE).

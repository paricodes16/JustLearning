# 🏹 Archer's Valley

A tablet-friendly archery game for the browser. **Pull back the bowstring, aim, and let go.** Beat wind, moving targets and shrinking bullseyes across endless levels.

Made by **paricodes16**.

## How to play

1. Touch anywhere on the screen and **drag back**, like pulling a real bowstring. The bow bends and the string stretches.
2. **The farther you pull, the more power.** A power bar shows below the archer.
3. **Drag down to aim higher**, drag straight back to shoot flat.
4. **Let go** to release the arrow. Lift your finger without pulling far enough to cancel the shot.

Rings score 2, 4, 6, 8 and **10 for the gold bullseye**. Hitting several targets in a row adds a streak bonus.

## Levels and stars

- Reach the first marker on the score bar to clear a level. Reach the next two for ⭐⭐ and ⭐⭐⭐.
- Valleys change from day to sunset to night.
- From level 2 the **wind** blows (watch the flag and the wind number). From level 3 targets **move**. More targets appear as you go, and they get smaller.
- The dotted aiming guide gets shorter every level, and disappears from level 13.
- Progress and stars are saved in your browser.

## Tablet tips

- Hold the tablet sideways (landscape).
- For full screen on an iPad, open the page in Safari, tap Share, then **Add to Home Screen**, and launch it from there. On Android, use the ⛶ button or "Add to Home screen" in Chrome.
- The game pauses on its own if you switch apps.

## Project structure

```
index.html        page, HUD and menus
css/style.css     layout and menu styling
js/audio.js       sound effects made with WebAudio (no audio files)
js/art.js         all drawing: sky, hills, archer, bow, targets, flag
js/game.js        physics, levels, input, scoring and the game loop
```

Plain HTML, CSS and JavaScript. No build step, no dependencies, no tracking. You can open `index.html` straight from your files.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and tick **Add a README file** (empty repos can fail on upload).
2. Upload `index.html`, `LICENSE`, and the `css` and `js` folders. When uploading, drag the folders in so their structure is kept.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. After a minute it is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

- Bow strength and gravity: `VK` and `GR` at the top of `js/game.js`
- Level design (targets, wind, arrows, star goals): the `mk()` function in `js/game.js`
- Valley themes and colors: the `TH` array in `js/art.js`
- Sounds: `js/audio.js`

## License

MIT, © 2026 paricodes16. See [LICENSE](LICENSE).

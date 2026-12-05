# 🌱 Sprout: a study timer that grows a plant

A small, single-file Pomodoro timer. Start a focus session and watch a plant grow. Finish it and the plant blooms, then joins your garden.

## Features

- Focus and break modes (25 / 5 minutes by default, adjustable from 1 to 90)
- A plant that sprouts leaves and flowers as time passes
- A garden that collects a flower for every finished focus session
- A chime when a session ends
- The countdown shows in the browser tab title
- Light and dark mode follow your system setting
- No build step, no dependencies, no tracking

## Run it

Open `index.html` in any modern browser. That's it.

## Put it online with GitHub Pages

1. Create a new repository on GitHub and upload these files.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute your timer is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

Everything lives in `index.html`:

- Default times: the `lens` object near the top of the script
- Colors: the CSS variables on `:root`
- Cheer messages: the `cheers` array
- Flower colors in the garden: the `cols` array

## License

MIT. See [LICENSE](LICENSE).

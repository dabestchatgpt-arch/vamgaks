# VAMGAKS Website

A responsive, dark neon-green VAMGAKS games landing page built with React and Vite.

## Run it on Windows

1. Install Node.js (LTS) if it is not already installed: https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted `VAMGAKS-WEBSITE` folder in Zed.
4. Open the terminal in Zed.
5. Run these commands one at a time:

```powershell
npm.cmd install
npm.cmd run dev
```

6. Open the local address Vite prints (usually `http://localhost:5173`).

## Build a production version

```powershell
npm.cmd run build
```

The finished website files will be in the `dist` folder.

## Edit the games

Open `src/main.jsx` and find the `games` array near the top. Each game has a name, tag, icon and description. Add new game objects there to add more cards.

The five current games are included. Their descriptions intentionally say "Game details coming soon" because gameplay details have not been provided yet.

## Notes

- The loading screen runs on each page load and has a playful dinosaur animation.
- The VAMGAKS wordmark is used in the header because the logo image file was not available in this build session.
- Google Fonts are used when an internet connection is available; system fallbacks are included.

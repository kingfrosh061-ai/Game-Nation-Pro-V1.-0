# Game Nation Pro V2.0 — Premium Game Build

This package is the next development stage of Game Nation Pro.

## Included playable games
- Neon Runner — canvas arcade runner
- Ludo — board presentation + dice vs computer
- Chess — local legal-move foundation + simple bot
- Bible Challenge — timed-style quiz flow, scoring and streaks
- City Drive — traffic driving prototype
- Nitro Race — arcade racing + nitro
- Battle Arena — top-down combat prototype
- Puzzle Rush — timed puzzle rounds

## Platform
- Mobile-first responsive UI
- Player XP, levels, high scores and achievements stored locally
- Daily challenge
- Private-room UI
- V2 multiplayer API/WebSocket foundation retained under `server/`
- Vite build setup for Vercel

## Deploying to Vercel
For the frontend, keep the Vercel preset as **Vite** and the Root Directory as `./`.
The games in this V2 package run in the browser and do not require the Node server for single-player play.

The `server/` directory is for the future multiplayer deployment. A standard Vercel static frontend deployment does not automatically turn that Node/WebSocket server into a persistent multiplayer server.

## Important
V2.0 is a substantial playable prototype, not an AAA clone of Subway Surfers, Dr Driving, Ludo or a commercial FPS. It uses original browser-rendered/vector-style graphics so the project is self-contained and copyright-safe. The next stage should add professional art/audio, deeper game rules, accounts/database and a production-authoritative multiplayer backend.

## GitHub upload
Upload the **contents of this folder** into your repository root so that `index.html`, `app.js`, `styles.css`, `platform.js`, `package.json` and the `games/` folder are at the top level.

Do not upload secrets or a real `.env` file.

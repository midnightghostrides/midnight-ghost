# MIDNIGHT GHOST RIDE

An endless night-ride runner by Midnight Ghost. One file, `index.html`: Canvas plus vanilla JavaScript, no libraries.

Play: https://midnightghostrides.github.io/ride/

## Controls

| Input | Action |
|---|---|
| Space, Up or W | Jump. Hold for a higher jump. |
| Down or S | Duck. In the air it also makes you fall faster. |
| Tap | Jump |
| Swipe down | Duck |
| M | Mute |

## Gameplay

- **Obstacles:** barriers, cones, café tables with two diners and red wine (jump); bats and drones (duck); red swooping bats that move up and down (time it).
- **Ramps** launch you high: ride onto them for +10 and a trail of moon orbs.
- **Moon orbs** give 5 points each. Every 5 in a row raises the combo multiplier (up to x4); missing one resets it.
- **Power-ups:** S shield (takes one hit), M magnet (pulls orbs in, 8 s), 2 double jump (10 s).
- **CLOSE!** bonus for passing an obstacle by a hair.
- **Every 500 points:** 3 s of ghost mode (you pass through everything), and the city moves to the next zone: Neon Downtown, Harbor Fog, Blackout Alley, Red Rain, Aurora Heights.
- **Blackout Alley:** the lights go out and only your headlight shows the road. Its battery drains in the dark; every moon orb refills a little. Orbs and the red lights on obstacles still glow.
- **Ghost rival:** your best run is recorded (distance and height every 0.2 s, in localStorage) and replayed as a violet ghost rider. The HUD shows how far away its end is; ride past that point to pass your ghost.
- **Pain et Pinot delivery:** when the restaurant passes by, a plate of khinkali waits on the road. Grab it, then jump into the glowing DROP window a few seconds later for +40.
- **Daily Ride:** the 📅 DAILY button (or D) plays today's course, the same for everyone (seeded by the UTC date), with its own TODAY'S TOP 10 board and its own ghost.
- **Goals:** 15 challenges (🏆 GOALS or G). Every few goals unlock a rider colour: Sakura, Gold, Toxic, Violet, Inferno, Khinkali. Progress lives in localStorage.
- **Install:** the game is a PWA (`manifest.webmanifest`, `sw.js`): installable where the browser offers it (⬇ INSTALL) and playable offline; the leaderboard is never cached.
- **Share card:** after a run, SHARE SCORE (or C) makes a 1080×1920 picture of the run with score, zone, moons and combo. Phones open the share sheet; computers download the PNG.
- **Effects:** neon bloom, combo afterimages, speed lines, screen shake, a short hit-stop on crash, phone vibration, and music that is muffled in the dark and opens up as the combo grows. Effects switch off by themselves on slow devices (or with `?nofx`).

## Assets

The game reads `assets.json`, the list of files that are present in `/assets`. Anything missing is drawn or synthesised in code, and no 404s are logged.

To swap in new art or sound, drop the file into `/assets` and add its name to `assets.json`.

- `rider.png` can be either:
  - a single sprite, or
  - a 3-frame sheet (ride A, ride B, duck) side by side.
- Obstacle images:
  - `obstacle_barrier.png` is 24×19 logical px.
  - `obstacle_cone.png` is 12×16.
  - `obstacle_bat.png` is 20×12.
  - `obstacle_drone.png` is 24×10.
  - Any multiple of these sizes works.
- `bg_city.png` is a seamless skyline strip with a transparent sky.
- Sounds: `jump.mp3`, `crash.mp3`, `point.mp3`, and `music.mp3`, which loops.

To test the code-only fallback, open the game with `?noassets`.

## Leaderboard

- **Name:** the game asks for a rider name once per browser session. A session cookie remembers that it has asked, and the last name used is pre-filled from `localStorage`.
- **Changing the name:** the 👤 button changes it between rides.
- **Scores:** each finished run is sent to `https://midnight-ghost.vercel.app/api/scores`. That is a Vercel function that keeps the best score per player in a private Vercel Blob store.
- **Board:** the TOP 10 shows on the game-over screen, and the top 3 show on the start screen.
- **Checks:** the API rejects names that are not 2–12 letters, numbers or `_-.`, and scores that could not be reached in the time the run lasted.
- **Turning it off:** open the game with `?noboard`.

## Tuning

All tuning constants are at the top of the script: `GRAVITY`, `JUMP_FORCE`, `START_SPEED`, `MAX_SPEED`, `SPEED_STEP`, `SPAWN_MIN`, `SPAWN_MAX` and others.

## Promo

The files in `/promo`:

- `cover_1920x1080.png`
- `thumb_1080x1920.png`
- `intro.mp4` (4 s, 9:16)
- `gameplay_9s.mp4` (9 s, 9:16)
- `capcut_plan.txt`

They were rendered from the game itself with `?capture=cover|thumb|intro|gameplay|sprites|audio`. Capture mode needs a local server that accepts `POST /save`.

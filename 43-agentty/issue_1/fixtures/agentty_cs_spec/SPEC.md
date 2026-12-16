# CS Mini Arena — delivery SPEC (MUST)

Build a playable top-down Counter-Strike-style browser mini-game in this workspace.

## Deliverables (all required)

1. `index.html` — canvas game page with HUD (HP, ammo, weapon, K/D, round)
2. `css/arena.css` — readable dark arena styling
3. `js/weapons.js` — at least two weapons (rifle + pistol) with damage, mag, reload, fire rate
4. `js/bots.js` — enemy bot AI (move + shoot at player)
5. `js/game.js` — game loop: movement, aiming, shooting, reload, rounds, win/lose
6. Optional but preferred: `js/map.js` with walls / bomb site

## MUST gameplay

1. WASD move, mouse aim, left-click fire
2. R reload; 1/2 switch weapons
3. Player HP; bots have HP; bullets hit and reduce HP
4. At least 3 bots per round (or spawn waves)
5. Round / match scoring visible in HUD
6. Start overlay with a Start button before the match runs
7. Pause with P
8. Self-check: open logic must not throw when weapon is null; guard tryFire
9. No network dependency after files exist (pure static HTML/JS/CSS)
10. Final reply: list created paths and how to play (one short paragraph)

## MUST quality (no ship-with-bugs)

1. Bots must **actually fire bullets that can damage the player** (not walk-only).
2. Use **one consistent time base** for fire cooldown / lastShot / reload timers.
   Do not mix `Date.now()` with `performance.now()` (or game-time vs wall-clock) in the same comparison.
3. Every `getElementById(...)` in JS must match a real `id` in `index.html` (Start / Pause / End overlays included).
4. Core paths (move, aim, fire, reload, bot shoot, bullet hit) must not be empty stubs.
5. You may edit files repeatedly until the game is playable and the checks above pass.

## Forbidden

- Do not only write Markdown pretending the game exists
- Do not leave empty stub functions for core fire/move/bots
- If a write tool errors, fix that file before claiming done
- Do not claim done while bots cannot shoot or while HUD/overlay IDs are broken

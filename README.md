# Lumen Maze

**Find the golden key, gather the gems, and escape the labyrinth.**

A complete maze game in a **single HTML file** (`game/index.html`). No
server, no build step, no dependencies, no network — open the file in a
browser and play. Works fully offline, on desktop and mobile.

![Gameplay with hint path](screenshots/01-gameplay-hint.jpg)

## How to play

1. You start in the top-left corner. The exit portal glows in the
   bottom-right — but it's **locked**.
2. **Find the golden key** first. It's deliberately placed far from both
   the entrance and the exit, so grabbing it is a real detour.
3. **Collect gems** along the way for bonus score. They're scattered on
   far and dead-end cells, so the greedy route and the fast route are
   rarely the same.
4. Reach the exit with the key to escape. Your score rewards speed,
   few steps (against par), and gems.

### Controls

| Input | Action |
|---|---|
| Arrow keys or `W` `A` `S` `D` | Move (moves queue smoothly) |
| Swipe on the maze, or the on-screen D-pad | Move on touch devices |
| `H` | Hint — reveal the BFS path to the key (or exit) for 6 seconds |
| `F` | Fog of war on/off |
| `N` | New maze |
| `R` | Restart the same maze |
| `P` or `Space` | Pause / resume (movement and timer freeze) |
| `M` | Mute / unmute sound |

## Features

- **Three procedural maze generators**, each with its own character:
  - *Depth-First Search* — long, winding rivers
  - *Prim's Algorithm* — many short branches
  - *Kruskal's Algorithm* — even, web-like
- **Four difficulties**: Sprout 15×11, Wanderer 23×17, Labyrinth 31×23,
  Abyss 43×31.
- **Key + locked exit quest**, collectible gems with a spread-out
  placement (greedy maximin, so gems don't cluster in one corner).
- **Braided mazes**: a few extra walls are knocked down after
  generation, creating loops and real route choices.
- **Hint system**: breadth-first search draws an animated dashed path
  to your current objective.
- **Fog of war mode** with a soft light radius and an objective arrow,
  for memory-based runs.
- **Pause / resume** (`P`, `Space`, or the Pause button) that freezes
  both movement and the timer, so a run can be interrupted without
  penalty.
- **Smooth animated movement** with an input queue, a fading trail,
  particle bursts, a pulsing player orb and a rotating exit portal.
- **Timer, step counter, par steps, score, and best times** per
  difficulty + generator, stored in `localStorage`.
- **Synthesized sound effects** via WebAudio — no audio files, mutable.
- **Dark neon art style**, all vector-drawn on canvas (no image assets,
  so it renders identically everywhere).
- **Responsive layout** with a touch D-pad on small screens.

![Fog of war mode](screenshots/02-fog-of-war.jpg)
![Abyss difficulty, Kruskal's algorithm](screenshots/03-abyss-kruskal.jpg)

## Run it

```bash
# just open the game file
open game/index.html        # macOS
xdg-open game/index.html    # Linux

# or build the submission output (game/ + screenshots/ + dossier.json)
node main.ts
```

`main.ts` copies `game/` and `screenshots/` into the output directory
(`MAKEFUN_OUTPUT_DIR`, default `/output`) and writes `dossier.json`
using the vendored `vendor/makefun-game.ts` library.

## Tech

- One file: `game/index.html` — HTML + CSS + vanilla JavaScript,
  canvas 2D, zero external references.
- Maze model: per-cell wall bitmask; generators carve walls
  symmetrically. Verified: 240 generated mazes (4 difficulties ×
  3 generators × 20) all fully connected with symmetric walls.
- Pathfinding: BFS for key/gem placement, par calculation, and hints.
- Screenshot demo modes: open `game/index.html?demo=hint`,
  `?demo=fog`, or `?demo=expert` to reproduce the shots above
  (real Chromium renders).

## License

MIT — see [LICENSE](LICENSE).

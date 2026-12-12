# 🧭 Lumen Maze

**Find the golden key, gather the gems, and escape the labyrinth.**

A complete maze game in a **single HTML file**. No server, no build step,
no dependencies, no network — download `index.html`, double-click it, and play.
Works fully offline, on desktop and mobile.

![Gameplay with hint path](screenshots/01-gameplay-hint.png)

## How to play

1. You start in the top-left corner. The exit portal glows in the bottom-right — but it's **locked** 🔒.
2. 🗝️ **Find the golden key** first. It's deliberately placed far from both the entrance and the exit, so grabbing it is a real detour.
3. 💎 **Collect gems** along the way for bonus score. They're scattered on far and dead-end cells, so the greedy route and the fast route are rarely the same.
4. 🚪 Reach the exit with the key to escape. Your score rewards speed, few steps, and gems.

### Controls

| Input | Action |
|---|---|
| `←` `↑` `↓` `→` or `W` `A` `S` `D` | Move (hold / tap repeatedly — moves queue smoothly) |
| Swipe on the maze, or the on-screen D-pad | Move on touch devices |
| `H` | Hint — reveal the BFS path to the key (or exit) for 6 seconds |
| `F` | Fog of war on/off |
| `N` | New maze |
| `R` | Restart the same maze |
| `P` or `Space` | Pause / resume (timer freezes too) |

## Features

- **Three procedural maze generators**, each with its own character:
  - *Depth-First Search* — long, winding rivers
  - *Prim's Algorithm* — many short branches
  - *Kruskal's Algorithm* — even, web-like
- **Four difficulties**: Sprout 15×11, Wanderer 23×17, Labyrinth 31×23, Abyss 43×31.
- **Key + locked exit quest**, collectible gems with a spread-out placement
  (greedy maximin, so gems don't cluster in one corner).
- **Braided mazes**: a few extra walls are knocked down after generation,
  creating loops and real route choices instead of one forced path.
- **Hint system**: breadth-first search draws an animated dashed path to your
  current objective.
- **Fog of war mode** for memory-based runs.
- **Smooth animated movement** with an input queue, a fading trail,
  particle bursts, a pulsing player orb and a rotating exit portal.
- **Timer, step counter, score, and best times** per difficulty + generator,
  stored in `localStorage`.
- **Pause / resume** (`P` or the Pause button) that freezes both movement
  and the timer, so a run can be interrupted without penalty.
- **Synthesized sound effects** via WebAudio — no audio files, mutable.
- **Dark neon art style**, all vector-drawn on canvas (no image assets,
  so it renders identically everywhere).
- **Responsive layout** with a touch D-pad on small screens.

![Fog of war mode](screenshots/02-fog-of-war.png)
![Abyss difficulty, Kruskal's algorithm](screenshots/03-abyss-kruskal.png)

## Tech

- One file: `index.html` (~30 KB) — HTML + CSS + vanilla JavaScript, canvas 2D.
- Maze model: per-cell wall bitmask; generators carve walls symmetrically.
- Pathfinding: BFS for key/gem placement, par calculation, and hints.
- Verified: 240 generated mazes (4 difficulties × 3 generators × 20)
  all fully connected with symmetric walls; screenshots are real
  Firefox renders at 1440×900.
- Screenshot demo modes: open `index.html?demo=hint`, `?demo=fog`, or
  `?demo=expert` to reproduce the shots above.

## Run it

```bash
# just open the file
open index.html        # macOS
xdg-open index.html    # Linux
# or serve it (optional)
python3 -m http.server
```

## License

MIT — see [LICENSE](LICENSE).

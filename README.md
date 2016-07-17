# amaze

Reproducible **maze generation** (recursive backtracking) and **solving** (BFS
shortest path) for Node. Zero dependencies.

```js
var amaze = require('amaze');

var maze = amaze.generate(20, 12, 42);   // cols, rows, seed
var path = amaze.solve(maze, 0, 20 * 12 - 1);
```

A generated maze is *perfect*: exactly one path between any two cells, so every
cell is reachable and `solve` always finds the unique route.

## API
- `generate(cols, rows, seed)` -> `{ cols, rows, cells }` (each cell has `n/s/e/w` walls)
- `openNeighbours(maze, i)` -> reachable cell indices
- `solve(maze, start, end)` -> array of cell indices, or `null`

## CLI

    amaze 20 12 42

## Test

    npm test

See `docs/screenshots/` for a rendered maze and how the algorithm carves it.

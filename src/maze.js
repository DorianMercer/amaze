'use strict';

var lcg = require('./rng').lcg;

var OPPOSITE = { n: 's', s: 'n', e: 'w', w: 'e' };

// Generate a "perfect" maze (exactly one path between any two cells) with
// recursive backtracking: carve from a cell to a random unvisited neighbour,
// removing the wall between them, and backtrack when stuck.
function generate(cols, rows, seed) {
  var rng = lcg(seed);
  var grid = [];
  for (var i = 0; i < cols * rows; i++) {
    grid.push({ n: true, s: true, e: true, w: true, visited: false });
  }
  function idx(r, c) { return r * cols + c; }

  var stack = [0];
  grid[0].visited = true;
  while (stack.length) {
    var cur = stack[stack.length - 1];
    var r = Math.floor(cur / cols);
    var c = cur % cols;
    var neighbours = [];
    if (r > 0 && !grid[idx(r - 1, c)].visited) neighbours.push(['n', idx(r - 1, c)]);
    if (r < rows - 1 && !grid[idx(r + 1, c)].visited) neighbours.push(['s', idx(r + 1, c)]);
    if (c < cols - 1 && !grid[idx(r, c + 1)].visited) neighbours.push(['e', idx(r, c + 1)]);
    if (c > 0 && !grid[idx(r, c - 1)].visited) neighbours.push(['w', idx(r, c - 1)]);

    if (!neighbours.length) { stack.pop(); continue; }
    var pick = neighbours[Math.floor(rng() * neighbours.length)];
    var dir = pick[0];
    var next = pick[1];
    grid[cur][dir] = false;
    grid[next][OPPOSITE[dir]] = false;
    grid[next].visited = true;
    stack.push(next);
  }
  return { cols: cols, rows: rows, cells: grid };
}

// The cells reachable in one step from `i` (walls that were carved open).
function openNeighbours(maze, i) {
  var cols = maze.cols;
  var r = Math.floor(i / cols);
  var c = i % cols;
  var cell = maze.cells[i];
  var out = [];
  if (!cell.n) out.push((r - 1) * cols + c);
  if (!cell.s) out.push((r + 1) * cols + c);
  if (!cell.e) out.push(r * cols + (c + 1));
  if (!cell.w) out.push(r * cols + (c - 1));
  return out;
}

module.exports = { generate, openNeighbours };

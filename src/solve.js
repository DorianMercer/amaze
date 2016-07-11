'use strict';

var openNeighbours = require('./maze').openNeighbours;

// Shortest path through the maze from `start` to `end` (breadth-first search).
// Returns an array of cell indices, or null if unreachable.
function solve(maze, start, end) {
  var prev = {};
  prev[start] = -1;
  var queue = [start];
  while (queue.length) {
    var cur = queue.shift();
    if (cur === end) break;
    var nbrs = openNeighbours(maze, cur);
    for (var k = 0; k < nbrs.length; k++) {
      var n = nbrs[k];
      if (!(n in prev)) {
        prev[n] = cur;
        queue.push(n);
      }
    }
  }
  // unreachable end (never happens in a perfect maze, but be safe)
  if (!(end in prev)) return null;
  var path = [];
  var c = end;
  while (c !== -1) {
    path.unshift(c);
    c = prev[c];
  }
  return path;
}

module.exports = { solve };

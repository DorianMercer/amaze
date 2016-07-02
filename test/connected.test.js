'use strict';
var assert = require('assert');
var maze = require('../src/maze');

// A perfect maze is fully connected: BFS from cell 0 must reach every cell.
var m = maze.generate(10, 8, 3);
var seen = { 0: true };
var q = [0];
while (q.length) {
  var cur = q.shift();
  var nbrs = maze.openNeighbours(m, cur);
  for (var i = 0; i < nbrs.length; i++) {
    if (!seen[nbrs[i]]) { seen[nbrs[i]] = true; q.push(nbrs[i]); }
  }
}
assert.strictEqual(Object.keys(seen).length, 80, 'every cell is reachable');
console.log('connected ok');

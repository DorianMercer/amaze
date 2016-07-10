'use strict';
var assert = require('assert');
var maze = require('../src/maze');
var solve = require('../src/solve').solve;

var m = maze.generate(12, 9, 21);
var path = solve(m, 0, m.cells.length - 1);
assert.ok(path, 'a path exists in a perfect maze');
assert.strictEqual(path[0], 0, 'path starts at the start');
assert.strictEqual(path[path.length - 1], m.cells.length - 1, 'path ends at the end');
// every consecutive pair must be an open neighbour
for (var i = 1; i < path.length; i++) {
  assert.ok(maze.openNeighbours(m, path[i - 1]).indexOf(path[i]) >= 0, 'steps are valid');
}
console.log('solve ok');

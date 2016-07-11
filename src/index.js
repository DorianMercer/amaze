'use strict';

var maze = require('./maze');
var solve = require('./solve').solve;

module.exports = {
  generate: maze.generate,
  openNeighbours: maze.openNeighbours,
  solve: solve
};

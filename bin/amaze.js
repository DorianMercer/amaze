#!/usr/bin/env node
'use strict';

// amaze <cols> <rows> [seed] -> prints an ASCII maze.
var generate = require('../src/maze').generate;
var toAscii = require('../src/ascii').toAscii;

var cols = parseInt(process.argv[2] || '15', 10);
var rows = parseInt(process.argv[3] || '10', 10);
var seed = parseInt(process.argv[4] || String(Date.now() % 100000), 10);
console.log(toAscii(generate(cols, rows, seed)));

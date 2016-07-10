'use strict';
var assert = require('assert');
var generate = require('../src/maze').generate;

var a = generate(8, 6, 7);
var b = generate(8, 6, 7);
assert.deepStrictEqual(a.cells, b.cells, 'same seed -> same maze');
assert.strictEqual(a.cells.length, 48, 'grid size');
var c = generate(8, 6, 99);
assert.notDeepStrictEqual(a.cells, c.cells, 'different seed -> different maze');
console.log('generate ok');

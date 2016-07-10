'use strict';

// A small linear-congruential RNG so maze generation is reproducible from a seed.
function lcg(seed) {
  var s = (seed >>> 0) || 1;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

module.exports = { lcg };

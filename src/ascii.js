'use strict';

// Render a maze as ASCII art (each cell is 2 chars wide).
function toAscii(maze) {
  var cols = maze.cols;
  var rows = maze.rows;
  var lines = ['+' + repeat('--+', cols)];
  for (var r = 0; r < rows; r++) {
    var top = '|';
    var bottom = '+';
    for (var c = 0; c < cols; c++) {
      var cell = maze.cells[r * cols + c];
      top += '  ' + (cell.e ? '|' : ' ');
      bottom += (cell.s ? '--' : '  ') + '+';
    }
    lines.push(top);
    lines.push(bottom);
  }
  return lines.join('\n');
}

function repeat(s, n) {
  var out = '';
  for (var i = 0; i < n; i++) out += s;
  return out;
}

module.exports = { toAscii };

# How it works

**Generation** (recursive backtracking): start at a cell, mark it visited, and
repeatedly step to a random *unvisited* neighbour, knocking down the wall between
them. When a cell has no unvisited neighbours, backtrack. This produces a perfect
maze - a spanning tree over the grid, so there are no loops and no isolated cells.

**Solving** (BFS): because the maze is a tree, breadth-first search from the start
finds the one and only path to the end; the parent pointers are walked back to
build it.

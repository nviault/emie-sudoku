/**
 * 6x6 Sudoku Grid Generator
 * Blocks are 2x3 (2 rows, 3 columns)
 */

function generateGrid() {
  const grid = Array.from({ length: 6 }, () => Array(6).fill(0));

  function isValid(row, col, num) {
    // Check row
    for (let x = 0; x < 6; x++) {
      if (grid[row][x] === num) return false;
    }

    // Check column
    for (let x = 0; x < 6; x++) {
      if (grid[x][col] === num) return false;
    }

    // Check 2x3 block
    const startRow = Math.floor(row / 2) * 2;
    const startCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 2; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[startRow + i][startCol + j] === num) return false;
      }
    }

    return true;
  }

  function solve() {
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        if (grid[row][col] === 0) {
          const nums = [1, 2, 3, 4, 5, 6].sort(() => Math.random() - 0.5);
          for (let num of nums) {
            if (isValid(row, col, num)) {
              grid[row][col] = num;
              if (solve()) return true;
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solve();
  return grid;
}

function createPuzzle(grid, holes = 18) {
  const puzzle = grid.map(row => [...row]);
  let removed = 0;
  while (removed < holes) {
    const row = Math.floor(Math.random() * 6);
    const col = Math.floor(Math.random() * 6);
    if (puzzle[row][col] !== 0) {
      puzzle[row][col] = 0;
      removed++;
    }
  }
  return puzzle;
}

if (typeof module !== 'undefined') {
  module.exports = { generateGrid, createPuzzle };
}

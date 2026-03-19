const { generateGrid } = require('../src/sudoku');

function checkGrid(grid) {
  // Check rows
  for (let r = 0; r < 6; r++) {
    const row = grid[r];
    const seen = new Set(row);
    if (seen.size !== 6 || seen.has(0)) return false;
  }

  // Check columns
  for (let c = 0; c < 6; c++) {
    const col = grid.map(row => row[c]);
    const seen = new Set(col);
    if (seen.size !== 6 || seen.has(0)) return false;
  }

  // Check 2x3 blocks
  for (let rb = 0; rb < 3; rb++) {
    for (let cb = 0; cb < 2; cb++) {
      const block = [];
      const startRow = rb * 2;
      const startCol = cb * 3;
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 3; j++) {
          block.push(grid[startRow + i][startCol + j]);
        }
      }
      const seen = new Set(block);
      if (seen.size !== 6 || seen.has(0)) return false;
    }
  }

  return true;
}

function runTests() {
  console.log('Running 100 Sudoku grid tests...');
  let passed = 0;
  for (let i = 0; i < 100; i++) {
    const grid = generateGrid();
    if (checkGrid(grid)) {
      passed++;
    } else {
      console.error('Failed test at iteration', i, grid);
    }
  }
  console.log(`Passed ${passed}/100 tests.`);
  process.exit(passed === 100 ? 0 : 1);
}

runTests();

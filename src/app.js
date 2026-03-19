let currentPuzzle = [];
let solvedGrid = [];
let selectedAnimalId = null;
let currentSymbols = [];

const gridElement = document.getElementById('sudoku-grid');
const pickerElement = document.querySelector('.picker-options');
const newGameBtn = document.getElementById('new-game');
const printBtn = document.getElementById('print-btn');
const difficultySelect = document.getElementById('difficulty-select');

function init() {
    newGame();

    newGameBtn.addEventListener('click', () => {
        newGame();
    });

    printBtn.addEventListener('click', () => {
        window.print();
    });
}

function pickRandomSymbols() {
    // Pick 6 random symbols from the pool of 20
    const shuffled = [...symbolsPool].sort(() => 0.5 - Math.random());
    currentSymbols = shuffled.slice(0, 6);
    // Sort them by original ID to keep some consistency if desired, or just use as is
    // Let's re-map their IDs for the Sudoku logic (1-6)
    currentSymbols = currentSymbols.map((s, index) => ({
        ...s,
        logicId: index + 1
    }));
}

function renderPicker() {
    pickerElement.innerHTML = '';
    currentSymbols.forEach(symbol => {
        const option = document.createElement('div');
        option.classList.add('picker-option');
        option.innerHTML = symbol.svg;
        option.title = symbol.name;
        option.addEventListener('click', () => {
            document.querySelectorAll('.picker-option').forEach(el => el.classList.remove('active'));
            option.classList.add('active');
            selectedAnimalId = symbol.logicId;
        });
        pickerElement.appendChild(option);
    });
    // Default select first animal
    if (pickerElement.firstChild) {
        pickerElement.firstChild.click();
    }
}

function newGame() {
    pickRandomSymbols();
    renderPicker();
    const difficulty = parseInt(difficultySelect.value);
    solvedGrid = generateGrid();
    currentPuzzle = createPuzzle(solvedGrid, difficulty);
    renderGrid();
}

function renderGrid() {
    gridElement.innerHTML = '';
    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            const value = currentPuzzle[r][c];

            if (value !== 0) {
                const symbol = currentSymbols.find(s => s.logicId === value);
                cell.innerHTML = symbol.svg;
                cell.classList.add('fixed');
            } else {
                cell.addEventListener('click', () => {
                    if (selectedAnimalId) {
                        const existingValue = currentPuzzle[r][c];
                        if (existingValue === selectedAnimalId) {
                            // If same, clear
                            currentPuzzle[r][c] = 0;
                            cell.innerHTML = '';
                        } else {
                            // Update value
                            currentPuzzle[r][c] = selectedAnimalId;
                            const symbol = currentSymbols.find(s => s.logicId === selectedAnimalId);
                            cell.innerHTML = symbol.svg;
                        }
                        checkVictory();
                    }
                });
            }
            gridElement.appendChild(cell);
        }
    }
}

function checkVictory() {
    let complete = true;
    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            if (currentPuzzle[r][c] === 0) {
                complete = false;
                break;
            }
        }
        if (!complete) break;
    }

    if (complete) {
        if (isGridCorrect(currentPuzzle)) {
            setTimeout(() => alert('Bravo ! Tu as complété le Sudoku !'), 100);
        }
    }
}

function isGridCorrect(grid) {
    for (let i = 0; i < 6; i++) {
        const row = new Set();
        const col = new Set();
        for (let j = 0; j < 6; j++) {
            if (grid[i][j] === 0 || row.has(grid[i][j])) return false;
            row.add(grid[i][j]);
            if (grid[j][i] === 0 || col.has(grid[j][i])) return false;
            col.add(grid[j][i]);
        }
    }
    for (let rb = 0; rb < 3; rb++) {
        for (let cb = 0; cb < 2; cb++) {
            const block = new Set();
            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 3; j++) {
                    const val = grid[rb * 2 + i][cb * 3 + j];
                    if (val === 0 || block.has(val)) return false;
                    block.add(val);
                }
            }
        }
    }
    return true;
}

init();

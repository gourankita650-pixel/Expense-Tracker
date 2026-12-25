const puzzle = document.getElementById("puzzle");
const movesDisplay = document.getElementById("moves");
const timerDisplay = document.getElementById("timer");
const message = document.getElementById("message");

const shuffleBtn = document.getElementById("shuffleBtn");
const restartBtn = document.getElementById("restartBtn");

let tiles = [];
let moves = 0;
let seconds = 0;
let timerInterval = null;
let gameStarted = false;

const solvedState = [
    1, 2, 3, 4,
    5, 6, 7, 8,
    9, 10, 11, 12,
    13, 14, 15, 0
];

// Initialize game
function initGame() {
    tiles = [...solvedState];

    moves = 0;
    seconds = 0;
    gameStarted = false;

    clearInterval(timerInterval);
    timerInterval = null;

    movesDisplay.textContent = moves;
    timerDisplay.textContent = "00:00";
    message.textContent = "";

    renderPuzzle();
}

// Render tiles
function renderPuzzle() {
    puzzle.innerHTML = "";

    tiles.forEach((number, index) => {

        const tile = document.createElement("div");

        tile.classList.add("tile");

        if (number === 0) {
            tile.classList.add("empty");
        } else {
            tile.textContent = number;
            tile.addEventListener("click", () => moveTile(index));
        }

        puzzle.appendChild(tile);
    });
}

// Check if tile can move
function isAdjacent(index1, index2) {

    const row1 = Math.floor(index1 / 4);
    const col1 = index1 % 4;

    const row2 = Math.floor(index2 / 4);
    const col2 = index2 % 4;

    return (
        Math.abs(row1 - row2) +
        Math.abs(col1 - col2) === 1
    );
}

// Move tile
function moveTile(index) {

    if (message.textContent !== "") {
        return;
    }

    const emptyIndex = tiles.indexOf(0);

    if (!isAdjacent(index, emptyIndex)) {
        return;
    }

    if (!gameStarted) {
        startTimer();
        gameStarted = true;
    }

    // Swap tiles
    [tiles[index], tiles[emptyIndex]] =
        [tiles[emptyIndex], tiles[index]];

    moves++;

    movesDisplay.textContent = moves;

    renderPuzzle();

    checkWin();
}

// Start timer
function startTimer() {

    timerInterval = setInterval(() => {

        seconds++;

        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        timerDisplay.textContent =
            String(minutes).padStart(2, "0") +
            ":" +
            String(remainingSeconds).padStart(2, "0");

    }, 1000);
}

// Check winning condition
function checkWin() {

    if (tiles.every((number, index) =>
        number === solvedState[index]
    )) {

        clearInterval(timerInterval);

        message.textContent =
            "🎉 Congratulations! You Won!";

        gameStarted = false;
    }
}

// Shuffle puzzle using valid moves
function shufflePuzzle() {

    initGame();

    let previousEmptyIndex = -1;

    for (let i = 0; i < 300; i++) {

        const emptyIndex = tiles.indexOf(0);

        const possibleMoves = [];

        for (let index = 0; index < 16; index++) {

            if (
                isAdjacent(index, emptyIndex) &&
                index !== previousEmptyIndex
            ) {
                possibleMoves.push(index);
            }
        }

        const randomIndex = possibleMoves[
            Math.floor(Math.random() * possibleMoves.length)
        ];

        previousEmptyIndex = emptyIndex;

        [tiles[randomIndex], tiles[emptyIndex]] =
            [tiles[emptyIndex], tiles[randomIndex]];
    }

    renderPuzzle();

    moves = 0;
    seconds = 0;

    movesDisplay.textContent = "0";
    timerDisplay.textContent = "00:00";

    message.textContent = "";
    gameStarted = false;
}

// Buttons
shuffleBtn.addEventListener("click", shufflePuzzle);

restartBtn.addEventListener("click", initGame);

// Start
initGame();
shufflePuzzle();
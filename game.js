const ROWS = 6;
const COLS = 7;
const EMPTY = 0;         

let board = [];
let currentPlayer = 1;
let gameOver = false;
let winner = 0;

function createBoard() {
  board = [];
  for (let r = 0; r < ROWS; r++) {
    const row = [];
    for (let c = 0; c < COLS; c++) {
      row.push(EMPTY);
    }
    board.push(row);
  }
}

function startGame() {
  createBoard();
  currentPlayer = 1;
  gameOver = false;
  winner = 0;
}
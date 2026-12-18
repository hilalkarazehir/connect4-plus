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

function switchPlayer() {
  currentPlayer = (currentPlayer === 1) ? 2 : 1;
}

function getFreeRow(col) {
  for (let r = ROWS - 1; r >= 0; r--) {  
    if (board[r][col] === EMPTY) {
      return r;
    }
  }
  return -1;                           
}

function playMove(col) {
  if (gameOver) return "over";
  const row = getFreeRow(col);
  if (row === -1) return "full";
  board[row][col] = currentPlayer;
  switchPlayer();
  return "next";
}
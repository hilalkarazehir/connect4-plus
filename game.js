const ROWS = 6;
const COLS = 7;
const EMPTY = 0;          
const TURN_SECONDS = 10;

let board = [];
let currentPlayer = 1;
let gameOver = false;
let winner = 0;
let scores = { 1: 0, 2: 0 };
let timeLeft = TURN_SECONDS;
let timerId = null;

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

function countInDirection(row, col, dRow, dCol) {
  const player = board[row][col];
  let count = 0;
  let r = row + dRow;
  let c = col + dCol;
  while (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
    count++;
    r += dRow;
    c += dCol;
  }
  return count;
}

function checkWin(row, col) {
  const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];
  for (const [dRow, dCol] of directions) {
    const total = 1
      + countInDirection(row, col, dRow, dCol)
      + countInDirection(row, col, -dRow, -dCol);
    if (total >= 4) return true;
  }
  return false;
}

function isBoardFull() {
  for (let c = 0; c < COLS; c++) {
    if (board[0][c] === EMPTY) return false;   
  }
  return true;
}

function playMove(col) {
  if (gameOver) return "over";
  const row = getFreeRow(col);
  if (row === -1) return "full";
  board[row][col] = currentPlayer;
  if (checkWin(row, col)) {
    gameOver = true;
    winner = currentPlayer;
    scores[currentPlayer]++;
    return "win";
  }
  if (isBoardFull()) {
    gameOver = true;
    return "draw";
  }
  switchPlayer();
  return "next";
}

function startTimer(onTick, onTimeout) {
  stopTimer();                       
  timeLeft = TURN_SECONDS;
  onTick(timeLeft);
  timerId = setInterval(function () {
    timeLeft--;
    onTick(timeLeft);
    if (timeLeft <= 0) {
      stopTimer();
      onTimeout();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function skipTurn() {
  if (gameOver) return;
  switchPlayer();
}

function resetScores() {
  scores = { 1: 0, 2: 0 };
}
const boardEl = document.getElementById("board");
const timerEl = document.getElementById("timer");
const statusEl = document.getElementById("status-message");
const score1El = document.getElementById("score1");
const score2El = document.getElementById("score2");
const player1Card = document.getElementById("player1-card");
const player2Card = document.getElementById("player2-card");
const resetGameBtn = document.getElementById("reset-game-btn");
const resetScoresBtn = document.getElementById("reset-scores-btn");

function renderBoard() {
  boardEl.innerHTML = "";
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      if (board[r][c] === 1) cell.classList.add("player1");
      if (board[r][c] === 2) cell.classList.add("player2");

      cell.addEventListener("click", function () {
        handleColumnClick(c);
      });

      boardEl.appendChild(cell);
    }
  }
}

function updateUI(customMessage) {
  score1El.textContent = scores[1];
  score2El.textContent = scores[2];

  player1Card.classList.toggle("active-p1", !gameOver && currentPlayer === 1);
  player2Card.classList.toggle("active-p2", !gameOver && currentPlayer === 2);

  if (customMessage) {
    statusEl.textContent = customMessage;
  } else {
    const color = currentPlayer === 1 ? "Red" : "Yellow";
    statusEl.textContent = `Player ${currentPlayer}'s Turn (${color})`;
  }
}

function updateTimerDisplay(seconds) {
  const formatted = seconds < 10 ? `00:0${seconds}` : `00:${seconds}`;
  timerEl.textContent = formatted;
}

function beginTurnTimer() {
  startTimer(updateTimerDisplay, function () {
    skipTurn();
    updateUI(`Time's up! Now Player ${currentPlayer}'s Turn`);
    beginTurnTimer();
  });
}

function handleColumnClick(col) {
  const result = playMove(col);
  if (result === "over") return;
  if (result === "full") {
    statusEl.textContent = "Column is full! Choose another one.";
    return;
  }

  renderBoard();

  if (result === "win") {
    stopTimer();
    updateUI(`Player ${winner} Wins!`);
  } else if (result === "draw") {
    stopTimer();
    updateUI("It's a Draw!");
  } else {
    updateUI();
    beginTurnTimer();
  }
}

function initGame() {
  startGame();
  renderBoard();
  updateUI();
  beginTurnTimer();
}

resetGameBtn.addEventListener("click", initGame);

resetScoresBtn.addEventListener("click", function () {
  resetScores();
  initGame();
});

initGame();
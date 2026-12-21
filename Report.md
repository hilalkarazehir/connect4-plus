# Connect 4+ - Project Report

Hilal Karazehir and Oğuz Sinan Açıkgöz (Group 5)

## 1. Introduction

Connect 4 is a classic two-player game, but most free online versions are full of ads and look outdated. Our project, Connect 4+, is a clean and simple web game for two players on the same computer. It follows the normal Connect 4 rules and adds a 10-second timer for each move, so games stay fast. We also plan to add two jokers for each player, Lock Column and Remove Disc, to make the game more strategic.

We made the game for university students who want a quick game during a break, without creating an account or installing anything. It is built with HTML, CSS and JavaScript, so it runs directly in the browser.

## 2. Related Work

We looked at two popular free Connect 4 websites, Papergames and Coolmath Games. Both open right away in the browser and use the rules that everyone knows. Their main problems are the many ads, the older look, and the lack of any extra features such as a move timer.

| | Papergames | Coolmath Games | Connect 4+ |
|---|---|---|---|
| Instant browser access | Yes | Yes | Yes |
| Ads | Yes | Yes | No |
| Interface | Older | Older | Clean and simple |
| Turn timer | No | No | 10 seconds |
| Extra strategy | No | No | 2 jokers (planned) |

Connect 4+ keeps the simple access of these sites but removes the ads and adds the timer and jokers.

## 3. Requirements and Scope

**Functional requirements**

- A 6x7 board for two players on the same computer. Discs fall to the lowest free cell of the chosen column.
- Players take turns. A move in a full column is not allowed.
- The game detects four in a row (horizontal, vertical, diagonal) and a draw when the board is full.
- Each move has a 10-second limit. When time runs out, the turn passes to the other player.
- The game keeps a score for each player. "Reset Game" starts a new round and keeps the score, "Reset Scores" sets the score to 0.
- Planned: two jokers per player (Lock Column and Remove Disc), and extras such as sound, dark mode and a winning animation.

**Non-functional requirements**

- No ads, no account, no installation. It runs in the browser.
- The board fits phone and desktop screens.
- The code is simple and readable.

**Out of scope:** online multiplayer, playing against the computer (AI), and user accounts.

## 4. Design

The code is split into game rules (`game.js`) and screen code (`ui.js`, `index.html`, `style.css`). `game.js` never touches the page. `ui.js` draws the board, reads clicks and calls the functions of `game.js`.

The board is a two-dimensional array `board[row][col]` with 6 rows and 7 columns: 0 means empty, 1 is Player 1 (red) and 2 is Player 2 (yellow).

The main function is `playMove(col)`. It returns a text result (`"next"`, `"win"`, `"draw"`, `"full"` or `"over"`) so that `ui.js` knows what to show.

```
click on a column
      |
      v
playMove(col): game over or column full? --> nothing changes
      |
      v
put the disc on the lowest free cell
      |
      v
four in a row? --yes--> winner, score +1
      | no
      v
board full? ----yes--> draw
      | no
      v
switch player, redraw the board, restart the 10-second timer
```

To check for a win, only the newest disc is examined. In each of the four line directions (horizontal, vertical, two diagonals) the code counts same-colored discs on both sides of it. If the total with the new disc is 4 or more, the player wins.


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
# Connect 4+

Connect 4+ is a clean, ad-free local two-player web game built with HTML, CSS, and JavaScript. It brings a fast-paced twist to classic Connect 4 with a 10-second turn timer and planned strategic jokers, designed for quick matches right in the browser with no account or installation required.

![Connect 4+ Screenshot](screenshots/gameplay.png) 
![Connect 4+ Win Screen](screenshots/gameplay2.png)



## Features

- **6x7 Interactive Board:** Gravity-based disc dropping with turn switching.
- **Win & Draw Detection:** Automatic checks for horizontal, vertical, diagonal wins, and full-board draws.
- **10-Second Turn Timer:** Countdown for each move; if time runs out, the turn automatically passes to the opponent.
- **Score Tracking:** Keeps track of wins for both players across rounds.
- **Reset & Quit Controls:** Reset clears the board while keeping scores; Quit resets both the board and scores.
- **Strategic Jokers (Planned):** Lock Column and Remove Disc mechanics to be added in the next milestone.

## How to Play

1. Two players take turns on the same device: **Player 1 (Red)** and **Player 2 (Yellow)**.
2. Click any column (1–7) to drop a disc into the lowest available slot.
3. Each player has **10 seconds** per turn. If the timer reaches zero, the turn is skipped.
4. The first player to connect **4 discs** horizontally, vertically, or diagonally wins the round.
5. **Planned Jokers (1 use per match each, uses the player's turn):**
   - **Lock Column:** Blocks a chosen column for the opponent's next turn.
   - **Remove Disc:** Deletes the opponent's top disc from a chosen column.

## How to Run

No installation or external libraries are needed.

1. Clone or download this repository:
   ```bash
   git clone [https://github.com/hilalkarazehir/connect4-plus.git](https://github.com/hilalkarazehir/connect4-plus.git)
   ```
   *(Or click **Code → Download ZIP** on GitHub and extract the folder.)*
2. Open the `connect4-plus` folder.
3. Double-click `index.html` to open it in any modern web browser (Chrome, Edge, Firefox, Safari).

## Team (Group 5)

- **Hilal Karazehir** – Game Logic Developer (`game.js`, rules, timer, score logic)
- **Oğuz Sinan Açıkgöz** – UI/UX & Styling Lead (`index.html`, `style.css`, `ui.js`, responsive layout)
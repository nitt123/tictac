const gameBoard = (function () {
    let board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];
    const getBoard = () => board;
    const setBoard = (x, y, value) => {
        if (board[x][y] !== "") {
            return false;
        }

        board[x][y] = value;
        displayController.updateDisplay();
        console.log(board);
        return true;
    }
    const checkWin = () => {
        const winConditions = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],
            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]]
        ];
        for (const [a, b, c] of winConditions) {
            if (board[a[0]][a[1]] && board[a[0]][a[1]] === board[b[0]][b[1]] && board[b[0]][b[1]] === board[c[0]][c[1]]) {
                return true;

            }
        }
        return false;
    }
    const checkDraw = () => {
        return board.flat().every(cell => cell !== "");
    }


    const clearBoard = () => {
        board = [
            ["", "", ""],
            ["", "", ""],
            ["", "", ""]
        ];
        displayController.updateDisplay();
    }
    return { getBoard, setBoard, clearBoard, checkWin, checkDraw };
})();

const Player = (name, marker) => {
    return { name, marker };
}
const playerOne = Player("Player 1", "X");
const playerTwo = Player("Player 2", "O");

const gameController = (function () {
    let currentPlayer = playerOne;
    const playerOneElement = document.getElementById("player1");
    const playerTwoElement = document.getElementById("player2");

    const updatePlayerState = () => {
        playerOneElement.classList.toggle("active", currentPlayer === playerOne);
        playerOneElement.classList.toggle("inactive", currentPlayer !== playerOne);
        playerTwoElement.classList.toggle("active", currentPlayer === playerTwo);
        playerTwoElement.classList.toggle("inactive", currentPlayer !== playerTwo);
        playerOneElement.textContent = `${playerOne.name} (${playerOne.marker})`;
        playerTwoElement.textContent = `${playerTwo.name} (${playerTwo.marker})`;
    };

    const resetGame = () => {
        currentPlayer = playerOne;
        gameBoard.clearBoard();
        updatePlayerState();
    };

    const finishGame = (message) => {
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                alert(message);
                resetGame();
            });
        });
    };
    const switchPlayer = () => {
        currentPlayer = currentPlayer === playerOne ? playerTwo : playerOne;
        updatePlayerState();
    };

    updatePlayerState();

    const playRound = (x, y) => {
        const moveAccepted = gameBoard.setBoard(x, y, currentPlayer.marker);

        if (!moveAccepted) {
            return;
        }

        if (gameBoard.checkWin()) {
            finishGame(`${currentPlayer.name} wins!`);
            return;
        }

        if (gameBoard.checkDraw()) {
            finishGame("draw!");
            return;
        }

        switchPlayer();

        
    }

    return { playRound, resetGame };
})();

document.getElementById("reset").addEventListener("click", gameController.resetGame);


const displayController = (function () {
    const fields = document.querySelectorAll(".field");
    fields.forEach((field, index) => {
        field.addEventListener("click", () => {
            const x = Math.floor(index / 3);
            const y = index % 3;
            gameController.playRound(x, y);
        }
        );
    });
    const updateDisplay = () => {
        const board = gameBoard.getBoard();

        fields.forEach((field, index) => {
            const x = Math.floor(index / 3);
            const y = index % 3;
            field.textContent = board[x][y];
        });
        console.log("Display updated");
    }
    return { updateDisplay };
}
)();

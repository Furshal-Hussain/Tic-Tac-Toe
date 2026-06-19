const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "X";
let gameActive = true;

const winConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

// 🔊 click sound (simple pop using Web Audio API)
function playSound() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    oscillator.type = "square";
    oscillator.frequency.setValueAtTime(600, audioCtx.currentTime);
    oscillator.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.05);
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        if (cell.textContent !== "" || !gameActive) return;

        cell.textContent = currentPlayer;
        playSound();

        if (checkWin()) {
            statusText.textContent = currentPlayer + " wins! 🎉";
            gameActive = false;
            highlightWin();
        } 
        else if (isDraw()) {
            statusText.textContent = "It's a Draw 🤝";
            gameActive = false;
        } 
        else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
            statusText.textContent = currentPlayer + "'s turn";
        }
    });
});

function checkWin() {
    return winConditions.some(condition => {
        return condition.every(index => {
            return cells[index].textContent === currentPlayer;
        });
    });
}

function highlightWin() {
    winConditions.forEach(condition => {
        if (condition.every(index => cells[index].textContent === currentPlayer)) {
            condition.forEach(i => {
                cells[i].classList.add("win");
            });
        }
    });
}

function isDraw() {
    return [...cells].every(cell => cell.textContent !== "");
}

restartBtn.addEventListener("click", () => {
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "X's turn";
});
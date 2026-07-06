const choices = ["Rock", "Paper", "Scissors"];

let playerScore = 0;
let computerScore = 0;

const playerChoice = document.getElementById("player-choice");
const computerChoice = document.getElementById("computer-choice");
const winner = document.getElementById("winner");
const playerScoreText = document.getElementById("player-score");
const computerScoreText = document.getElementById("computer-score");

document.getElementById("rock").addEventListener("click", function () {
    playGame("Rock");
});

document.getElementById("paper").addEventListener("click", function () {
    playGame("Paper");
});

document.getElementById("scissors").addEventListener("click", function () {
    playGame("Scissors");
});

document.getElementById("reset").addEventListener("click", resetGame);

function playGame(player) {

    const computer = choices[Math.floor(Math.random() * choices.length)];

    playerChoice.textContent = "Player Choice: " + player;
    computerChoice.textContent = "Computer Choice: " + computer;

    if (player === computer) {
        winner.textContent = "It's a Draw!";
    }
    else if (
        (player === "Rock" && computer === "Scissors") ||
        (player === "Paper" && computer === "Rock") ||
        (player === "Scissors" && computer === "Paper")
    ) {
        winner.textContent = "You Win!";
        playerScore++;
    }
    else {
        winner.textContent = "Computer Wins!";
        computerScore++;
    }

    playerScoreText.textContent = playerScore;
    computerScoreText.textContent = computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;

    playerScoreText.textContent = 0;
    computerScoreText.textContent = 0;

    playerChoice.textContent = "Player Choice: -";
    computerChoice.textContent = "Computer Choice: -";
    winner.textContent = "Choose an option!";
}
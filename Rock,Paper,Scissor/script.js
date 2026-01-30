const choices = document.querySelectorAll(".choice");
const resultEl = document.getElementById("result");
const movesEl = document.getElementById("moves");

const winsEl = document.getElementById("wins");
const lossesEl = document.getElementById("losses");
const tiesEl = document.getElementById("ties");

const resetBtn = document.querySelector(".reset-btn");

let score = JSON.parse(localStorage.getItem("rps-score")) || {
  wins: 0,
  losses: 0,
  ties: 0
};

updateScore();

choices.forEach(button => {
  button.addEventListener("click", () => {
    const playerMove = button.dataset.move;
    playGame(playerMove);
  });
});

function playGame(playerMove) {
  const computerMove = getComputerMove();
  const outcome = getResult(playerMove, computerMove);

  resultEl.textContent = outcome;
  movesEl.textContent = `You chose ${playerMove}, Computer chose ${computerMove}`;

  if (outcome === "You Win") score.wins++;
  else if (outcome === "You Lose") score.losses++;
  else score.ties++;

  localStorage.setItem("rps-score", JSON.stringify(score));
  updateScore();
}

function getComputerMove() {
  const moves = ["rock", "paper", "scissors"];
  return moves[Math.floor(Math.random() * moves.length)];
}

function getResult(player, computer) {
  if (player === computer) return "It's a Tie";

  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "You Win";
  }

  return "You Lose";
}

function updateScore() {
  winsEl.textContent = `Wins: ${score.wins}`;
  lossesEl.textContent = `Losses: ${score.losses}`;
  tiesEl.textContent = `Ties: ${score.ties}`;
}

resetBtn.addEventListener("click", () => {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem("rps-score");
  resultEl.textContent = "Make your move";
  movesEl.textContent = "";
  updateScore();
});

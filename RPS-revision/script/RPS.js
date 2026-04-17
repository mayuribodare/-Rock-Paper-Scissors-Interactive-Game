const movesP = document.querySelector(".js-moves-p");
const resultP = document.querySelector(".js-result-p");
const scoreP = document.querySelector(".js-score-p");
const autoPlayButton = document.querySelector(".js-functionality-button");

let intervalId = null;
let score = JSON.parse(localStorage.getItem("myRPSScore")) || {
  win: 0,
  loss: 0,
  tie: 0,
};

const rpsResults = {};

function loadBody() {
  movesP.innerHTML = `--! Welcome To Rock-Paper-Scissor Game !--`;
  resultP.innerHTML = `Your Score: `;
  scoreP.innerHTML = `Win: ${score.win}<span class="score-extra-space"></span> Tie: ${score.tie}<span class="score-extra-space"></span> Loss: ${score.loss}`;
}

function playGame(playerMove) {
  computerMove = getRandomMove();
  getResult(playerMove, computerMove);
  updateScore(rpsResults.Result);

  movesP.innerHTML = `Player Move: ${rpsResults.PlayerMoveIcon} <span class="score-extra-space"></span> ${rpsResults.ComputerMoveIcon} :Computer Move`;
  resultP.innerHTML = `Result: ${rpsResults.Result}`;
  scoreP.innerHTML = `Win: ${score.win}<span class="score-extra-space"></span> Tie: ${score.tie}<span class="score-extra-space"></span> Loss: ${score.loss}`;
}

function getRandomMove() {
  randomNumber = Math.random();
  if (randomNumber <= 1 / 3) return "Rock";
  else if (randomNumber <= 2 / 3) return "Paper";
  else return "Scissor";
}

function getResult(playerMove, computerMove) {
  let result;

  if (computerMove == playerMove) result = "Tie";
  else {
    switch (playerMove) {
      case "Rock":
        if (computerMove == "Paper") result = "Computer Win";
        else result = "You Win";
        break;

      case "Paper":
        if (computerMove == "Scissor") result = "Computer Win";
        else result = "You Win";
        break;

      case "Scissor":
        if (computerMove == "Rock") result = "Computer Win";
        else result = "You Win";
        break;
    }
  }

  let playerMoveIcon = `<img src='./images/${getMoveIcon(
    playerMove
  )}' class='move-results-icon'>`;
  let computerMoveIcon = `<img src='./images/${getMoveIcon(
    computerMove
  )}' class='move-results-icon'>`;

  rpsResults.Result = result;
  rpsResults.PlayerMoveIcon = playerMoveIcon;
  rpsResults.ComputerMoveIcon = computerMoveIcon;
}

function getMoveIcon(move) {
  switch (move) {
    case "Rock":
      return "rock-emoji.png";

    case "Paper":
      return "paper-emoji.png";

    case "Scissor":
      return "scissors-emoji.png";
  }
}

function updateScore(result) {
  switch (result) {
    case "Computer Win":
      score.loss = score.loss += 1;
      break;
    case "You Win":
      score.win = score.win += 1;
      break;
    case "Tie":
      score.tie = score.tie += 1;
      break;
  }
  localStorage.setItem("myRPSScore", JSON.stringify(score));
}

function resetScore() {
  score.win = score.loss = score.tie = 0;
  localStorage.setItem("myRPSScore", JSON.stringify(score));
  scoreP.innerHTML = `Win: ${score.win}<span class="score-extra-space"></span> Tie: ${score.tie}<span class="score-extra-space"></span> Loss: ${score.loss}`;
}

function autoPlayMode() {
  score = JSON.parse(localStorage.getItem("myRPSScore")) || {
    win: 0,
    loss: 0,
    tie: 0,
  };
  if (!intervalId) {
    intervalId = setInterval(() => {
      playGame(getRandomMove());
      console.log(intervalId);
    }, 1000);
    autoPlayButton.style["background-color"] = "red";
    autoPlayButton.innerHTML = `Pause <img src="./images/pause-icon.svg" class="functionality-icon">`;
  } else {
    clearInterval(intervalId);
    intervalId = null;

    autoPlayButton.style["background-color"] = "greenyellow";
    autoPlayButton.innerHTML = `Auto-Play <img src="./images/play-icon.svg" class="functionality-icon">`;
  }
}

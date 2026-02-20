const board = document.getElementById("board");
const timerDisplay = document.getElementById("timer");
const movesDisplay = document.getElementById("moves");
const restartBtn = document.getElementById("restartBtn");
const bestTimeDisplay = document.getElementById("bestTime");

let cardsArray = ["🍎","🍌","🍇","🍉","🍓","🍍","🥝","🍒"];
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let time = 0;
let timer;
let gameStarted = false;

function startTimer() {
  timer = setInterval(() => {
    time++;
    timerDisplay.textContent = time;
  }, 1000);
}

function stopTimer() {
  clearInterval(timer);
}

function shuffle(array) {
  return array.sort(() => 0.5 - Math.random());
}

function createBoard() {
  board.innerHTML = "";
  let gameCards = shuffle([...cardsArray, ...cardsArray]);

  gameCards.forEach(symbol => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.symbol = symbol;
    card.innerHTML = "";
    board.appendChild(card);

    card.addEventListener("click", flipCard);
  });
}

function flipCard() {
  if (lockBoard || this === firstCard) return;

  if (!gameStarted) {
    startTimer();
    gameStarted = true;
  }

  this.classList.add("flipped");
  this.innerHTML = this.dataset.symbol;

  if (!firstCard) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesDisplay.textContent = moves;

  checkMatch();

}
function checkMatch() {
  if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
    resetTurn();
    checkWin();
  } else {
    lockBoard = true;
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard.innerHTML = "";
      secondCard.innerHTML = "";
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function checkWin() {
  const allCards = document.querySelectorAll(".card");
  const allFlipped = [...allCards].every(card =>
    card.classList.contains("flipped")
  );

  if (allFlipped) {
    stopTimer();

    let bestTime = localStorage.getItem("bestTime");
    if (!bestTime || time < bestTime) {
      localStorage.setItem("bestTime", time);
      bestTimeDisplay.textContent = time + "s";
    }

    setTimeout(() => {
      alert(" You Won!");
    }, 300);
  }
}

function loadBestTime() {
  let bestTime = localStorage.getItem("bestTime");
  if (bestTime) {
    bestTimeDisplay.textContent = bestTime + "s";
  }
}

function restartGame() {
  stopTimer();
  time = 0;
  moves = 0;
  gameStarted = false;
  timerDisplay.textContent = 0;
  movesDisplay.textContent = 0;
  createBoard();
}

restartBtn.addEventListener("click", restartGame);

loadBestTime();
createBoard();

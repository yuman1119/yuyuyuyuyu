let deck = [];
let playerCards = [];
let dealerCards = [];
let gameOver = false;

const dealerCardsDiv = document.getElementById("dealer-cards");
const playerCardsDiv = document.getElementById("player-cards");
const dealerScoreSpan = document.getElementById("dealer-score");
const playerScoreSpan = document.getElementById("player-score");
const messageP = document.getElementById("message");

document.getElementById("hit").addEventListener("click", hit);
document.getElementById("stand").addEventListener("click", stand);
document.getElementById("restart").addEventListener("click", startGame);

function createDeck() {
  const suits = ["♠", "♥", "♦", "♣"];
  const values = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  deck = [];
  for (let s of suits) {
    for (let v of values) {
      deck.push(v + s);
    }
  }
  deck.sort(() => Math.random() - 0.5);
}

function cardValue(card) {
  const v = card.slice(0, -1);
  if (v === "A") return 11;
  if (["K","Q","J"].includes(v)) return 10;
  return parseInt(v);
}

function calculateScore(cards) {
  let score = 0;
  let aces = 0;

  for (let c of cards) {
    score += cardValue(c);
    if (c.startsWith("A")) aces++;
  }

  while (score > 21 && aces > 0) {
    score -= 10;
    aces--;
  }

  return score;
}

function updateUI(showDealer = false) {
  playerCardsDiv.innerText = playerCards.join(" ");
  playerScoreSpan.innerText = calculateScore(playerCards);

  if (showDealer) {
    dealerCardsDiv.innerText = dealerCards.join(" ");
    dealerScoreSpan.innerText = calculateScore(dealerCards);
  } else {
    dealerCardsDiv.innerText = dealerCards[0] + " ?";
    dealerScoreSpan.innerText = "?";
  }
}

function startGame() {
  createDeck();
  playerCards = [deck.pop(), deck.pop()];
  dealerCards = [deck.pop(), deck.pop()];
  gameOver = false;
  messageP.innerText = "";
  updateUI();
}

function hit() {
  if (gameOver) return;
  playerCards.push(deck.pop());
  updateUI();

  if (calculateScore(playerCards) > 21) {
    gameOver = true;
    updateUI(true);
    messageP.innerText = "爆掉了！你輸了 😢";
  }
}

function stand() {
  if (gameOver) return;

  while (calculateScore(dealerCards) < 17) {
    dealerCards.push(deck.pop());
  }

  gameOver = true;
  updateUI(true);

  const playerScore = calculateScore(playerCards);
  const dealerScore = calculateScore(dealerCards);

  if (dealerScore > 21 || playerScore > dealerScore) {
    messageP.innerText = "你贏了 🎉";
  } else if (playerScore < dealerScore) {
    messageP.innerText = "你輸了 😭";
  } else {
    messageP.innerText = "平手 🤝";
  }
}

startGame();
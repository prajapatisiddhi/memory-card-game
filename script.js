let emojis = ['🐱', '🐶', '🦊', '🐸', '🐵', '🐼', '🐯', '🦁'];
let gameStarted = false;
let flippedCards = [];
let matched = 0;
let timer;
let timeLimit = 60;

function startGame() {
  document.getElementById("gameBoard").innerHTML = '';
  document.getElementById("gameStatus").textContent = '';
  matched = 0;
  flippedCards = [];
  gameStarted = true;

  let total = [...emojis, ...emojis].sort(() => 0.5 - Math.random());

  total.forEach((emoji, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <div class="card-inner" data-index="${index}" data-emoji="${emoji}">
        <div class="card-front">❓</div>
        <div class="card-back">${emoji}</div>
      </div>
    `;
    card.addEventListener('click', () => flipCard(card));
    document.getElementById("gameBoard").appendChild(card);
  });

  startTimer();
}

function flipCard(card) {
  if (!gameStarted || flippedCards.length >= 2 || card.classList.contains('flipped')) return;

  const inner = card.querySelector('.card-inner');
  card.classList.add('flipped');
  flippedCards.push(card);

  if (flippedCards.length === 2) {
    const [first, second] = flippedCards;
    const emoji1 = first.querySelector('.card-inner').dataset.emoji;
    const emoji2 = second.querySelector('.card-inner').dataset.emoji;

    if (emoji1 === emoji2) {
      matched += 1;
      flippedCards = [];
      if (matched === emojis.length) {
        clearInterval(timer);
        document.getElementById("gameStatus").textContent = "🎉 You Won!";
      }
    } else {
      setTimeout(() => {
        first.classList.remove('flipped');
        second.classList.remove('flipped');
        flippedCards = [];
      }, 800);
    }
  }
}

function startTimer() {
  let time = timeLimit;
  document.getElementById("timer").textContent = `⏱ Time Left: ${time}s`;

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").textContent = `⏱ Time Left: ${time}s`;

    if (time === 0) {
      clearInterval(timer);
      gameStarted = false;
      document.getElementById("gameStatus").textContent = "⛔ Time's up!";
    }
  }, 1000);
}

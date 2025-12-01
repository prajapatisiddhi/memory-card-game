# 1. Variable Definitions & Initialization
  let emojis = ['🐱', '🐶', '🦊', '🐸', '🐵', '🐼', '🐯', '🦁'];
  let gameStarted = false;
  let flippedCards = [];
  let matched = 0;
  let timer;
  let timeLimit = 60;

  > emojis: Ye array game mein use hone wale unique emojis hain. Har emoji do baar aayega kyunki pairs banane hain.
  gameStarted: Boolean flag hai jo game start hua hai ya nahi, ye check karta hai ki user cards flip kar sakta hai ya nahi.

  > flippedCards: Array hai jisme current flipped (ulta kiye) cards ko store karte hain. Do cards ek saath flip ho sakte hain.

  > matched: Ye counter hai ki kitne pairs abhi tak match ho chuke hain.

  > timer: Timer ke liye variable jisme setInterval ka reference store hoga.

  > timeLimit: Game ke liye total available time (seconds mein).

2. startGame() Function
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
  > Game board reset: gameBoard element ki innerHTML empty kar diya jata hai taaki purani cards remove ho jayein.
  > Game status reset: gameStatus (jahan message dikhte hain) ko clear kar dete hain.
  > Matched aur flippedCards reset: Pichle game ke data ko clear karke game naya start karte hain.
  > gameStarted = true: Game ko chaloo kar dete hain.

## Emojis duplicate aur shuffle:
  [...emojis, ...emojis] se emojis ko double karte hain kyunki pairs chahiye,
  .sort(() => 0.5 - Math.random()) ye array ko random order mein shuffle karta hai.

## Cards create karna:

  > forEach se har emoji ke liye ek card banate hain,
  > Card mein do divs hain — front (jo question mark show karta hai) aur back (jo emoji show karta hai),
  > data-emoji aur data-index attributes se card ko uniquely identify karte hain.

> Event listener: Har card pe click karne par flipCard() function call hota hai.
> Append card to board: Har card ko DOM mein add karte hain.
> Timer start karte hain: Game start hone ke saath timer bhi chaloo hota hai.

3. flipCard(card) Function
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
## Check conditions:

Agar game started nahi hua (!gameStarted),
  Ya already 2 cards flip ho chuke hain (flippedCards.length >= 2),
  Ya ye card already flip ho chuka hai (card.classList.contains('flipped')),
  toh return karke function rok dete hain (user card dobara na flip kare).

Card flip karna:

  Card pe flipped class add kar dete hain (jo CSS me card ulta karne ke liye hoti hai).
  Card ko flippedCards array mein add kar dete hain.

Jab 2 cards flip ho jayein:
  Dono cards ke emojis ko compare karte hain.

Agar dono emojis same hain:
  matched counter badhate hain,
  flippedCards array reset karte hain (empty kar dete hain),
  Aur check karte hain agar saare pairs mil gaye to game jeet gaya — timer stop karte hain aur message dikhate hain.

Agar match nahi hua:
  800 milliseconds (0.8 sec) baad dono cards se flipped class remove kar dete hain (cards wapas face down ho jate hain),

flippedCards reset kar dete hain.

4. startTimer() Function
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

## Timer initialization:
  Local variable time set karte hain timeLimit (60 seconds).
  Timer display ko update karte hain.

SetInterval:
  Har 1000 milliseconds (1 second) mein timer ko 1 se kam karte hain.
  Timer display ko update karte hain taaki user ko pata chale kitna time bacha hai.

Timer khatam hone pe:

  Timer stop karte hain (clearInterval(timer)).
  gameStarted ko false kar dete hain taaki game finish ho jaye.
  Message show karte hain "Time's up".


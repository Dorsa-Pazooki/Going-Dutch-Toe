const startPage = document.getElementById('start-page');
const gamePage = document.getElementById('game-page');
const gameOverPage = document.getElementById('game-over-page');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const winnerMessage = document.getElementById('winner-message');

/* here we have declared vaariables */

const cells = document.querySelectorAll('.cell');
const turnDisplay = document.getElementById('turn-display');
const timeDisplay = document.getElementById('time-display');
const feedbackMessage = document.getElementById('feedback-message');
const wordDisplay = document.getElementById('word');
const answerInput = document.getElementById('answer-input');
const submitButton = document.getElementById('submit-answer');

let board = Array(9).fill(null);     //holding 9 empty spaces inthe board variable//
let currentPlayer = 'X';            //using let here to ba able to change the value later//
let gameActive = false;             
let time = 30;
let timerInterval;                 
let canPlaceSymbol = false;

const dutchWords = [
  { word: "huis", answer: "house" },
  { word: "kat", answer: "cat" },
  { word: "boom", answer: "tree" },
  { word: "fiets", answer: "bike" },
  { word: "water", answer: "water" },
  {  word: "Goedemorgen", answer: "Good morning"},
  {  word: "Goedenavond", answer: "Good evening"},
  {  word: "Alstublieft", answer: "Please"},
  {  word: "lachen", answer: "laugh"},
  {  word: "maken", answer: "make"},
  {  word: "koffie", answer: "coffee"},
  {  word: "thee", answer: "tea"},
  {  word: "kip", answer: "chicken"},
  {  word: "vis", answer: "fish"},
];

startButton.addEventListener('click', () => {    // arrow function which means to the function after clicking//
  startPage.style.display = 'none';              // will access css display to hide the start page items after clicking//
  gamePage.style.display = 'block';              // this will shows the game screen right after hiding start page//
  startGame();                                   // it tells javascript to do whatever iis inside the satrtgame function//
});


restartButton.addEventListener('click', () => {  
  gameOverPage.style.display = 'none';
  gamePage.style.display = 'block';
  startGame();
});

function startGame() {
  board = Array(9).fill(null);                              // resets the game board to an empty state//
  currentPlayer = 'X';                                      // sets staring player to x//
  gameActive = true;                                        // this boolean flag tell the game whther its currently running//
  time = 30;                                                // sets timer to 30//
  canPlaceSymbol = false;                                   // prevents players from placing their symbol until thay have answerd the dutch word// 
  feedbackMessage.textContent = '';                         // ''(empty string) means no text , this clears any feedback messages from the previous turn//
  feedbackMessage.className = '';                           // this removes any css class from the feedback message//
  turnDisplay.textContent = `${currentPlayer}'s turn`;      // updates the UI to show whose turn it is//
  answerInput.value = '';                                   // this cleard thr input field where the player types their translation. value is the property that holds the current text inside an input//
  wordDisplay.textContent = '';                             // clears the dutch word display//
  cells.forEach(cell => cell.textContent = '');             // this loops through all the grid cells and clears thier content//
  startTurnTimer();                                         // foreach is a method that runs a function on every item in an array//
  loadDutchWord();
}

function startTurnTimer() {
  time = 30;
  timeDisplay.textContent = `time: ${time}s`;
  clearInterval(timerInterval);                             // stops any previous timer that might still be running//
  timerInterval = setInterval(() => {                       // clearinterval and setinterval are build in js methods//
    time--;                                                 // subtract 1 from time// 
    timeDisplay.textContent = `time: ${time}s`;             //updates the screeen to show the new time//
    if (time === 0) {                                       // checks if time has reached zero, ===srtrict comparison operator//
      clearInterval(timerInterval);                         
      handleTimeOut();
    }
  }, 1000);                                                 // in js time based functions like setinterval measure time in milliseconds that means the code inside stinterval will run every second//
}

function stopTurnTimer() {                                  // this runs when when the player finishes early//
  clearInterval(timerInterval);
}

function handleTimeOut() {
  feedbackMessage.textContent = "⏰ Time's up!";            // shows the clear message //
  feedbackMessage.className = 'incorrect';                  // sets the visual style of the text//
  canPlaceSymbol = false;                                   // this controls if the player is allowed to place their symbol or not//
  switchTurn();
}

function switchTurn() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';        // if current player is x turn to O else remain the x//
  turnDisplay.textContent = `${currentPlayer}'s turn`;
  answerInput.value = '';
  feedbackMessage.textContent = '';
  feedbackMessage.className = ''; 
  canPlaceSymbol = false;
  startTurnTimer();
  loadDutchWord();
}

function loadDutchWord() {
  const random = dutchWords[Math.floor(Math.random() * dutchWords.length)];    // this line will pick random dutch word from the array and stores it in random//
  wordDisplay.textContent = random.word;                           // random is an object from dutchword attay so random.word acsseses the dutch word and sets it as the visible text//
  wordDisplay.dataset.answer = random.answer;                      // dataset object is how js conect to a hidden atribute called data-answer in html//
}                                                                  // random.answer gives the translation which is stored invisibly in the element//

function checkWin() {
  const winPatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
  ];
  return winPatterns.some(([a,b,c]) =>
    board[a] && board[a] === board[b] && board[a] === board[c]
  );
}

function endGame(winner) {
  gameActive = false;
  stopTurnTimer();
  gamePage.style.display = 'none';
  gameOverPage.style.display = 'block';

  if (winner === "Nobody") {                        // check if the winner is a string//. //=== checks both value and type//
    winnerMessage.textContent = "It's a tie! But you're still a winner in Dutch!";
  } else {
    winnerMessage.textContent = `🎉 Player ${winner} wins! You're a winner in Dutch!`;
  }
}

cells.forEach((cell, index) => {                                      // would go through all the cells and attaches a click listener//
  cell.addEventListener('click', () => {                              // when a cel is clicked this function runs//
    if (!gameActive || board[index] || !canPlaceSymbol) return;       

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWin()) {
      endGame(currentPlayer);
    } else if (board.every(cell => cell)) {
      endGame("Nobody");
    } else {
      canPlaceSymbol = false;
      switchTurn();
    }
  });
});

submitButton.addEventListener('click', () => {
  if (!gameActive) return;

  const userAnswer = answerInput.value.trim().toLowerCase();
  const correctAnswer = wordDisplay.dataset.answer.toLowerCase();

  stopTurnTimer();

  if (userAnswer === correctAnswer) {
    feedbackMessage.textContent = "✅ Correct!";
    feedbackMessage.className = 'correct';
    canPlaceSymbol = true; 
  } else {
    feedbackMessage.textContent = "❌ Incorrect! Turn passed to other player.";
    feedbackMessage.className = 'incorrect';
    canPlaceSymbol = false; 
    switchTurn(); 
  }
});


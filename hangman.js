// ===== PHRASES (from your file) =====
const phrases = [
"curiosity killed the cat",
"world is your oyster",
"you need money to make money",
"all good things come to those who wait",
"if at first you dont succeed try try again",
"never put off till tomorrow what you can do today",
"two heads are better than one",
"life is what we make it",
"look before you leap",
"the best things in life are free"
];

// ===== GAME STATE =====
let phrase = "";
let solved = "";
let currentPlayer = 1;
let scores = {1:0, 2:0};
let letterValue = 0;

// ===== INIT =====
startGame();

function startGame() {
    phrase = phrases[Math.floor(Math.random()*phrases.length)];
    solved = phrase.replace(/[a-z]/gi, "_");
    currentPlayer = 1;
    setLetterValue();
    updateUI();
}

function setLetterValue() {
    letterValue = (Math.floor(Math.random()*10)+1)*100;
}

// ===== UI =====
function updateUI() {
    document.getElementById("phrase").textContent =
        solved.split("").join(" ");
    document.getElementById("turn").textContent =
        `Turn: Player ${currentPlayer} (Worth ${letterValue})`;
    document.getElementById("scores").textContent =
        `Player 1: ${scores[1]} | Player 2: ${scores[2]}`;
}

// ===== GAME LOGIC =====
function guessLetter() {
    const input = document.getElementById("guessInput");
    const letter = input.value.toLowerCase();
    input.value = "";

    if (!letter.match(/[a-z]/)) return;

    let found = false;
    let newSolved = solved.split("");

    for (let i=0;i<phrase.length;i++) {
        if (phrase[i] === letter && solved[i] === "_") {
            newSolved[i] = letter;
            found = true;
        }
    }

    if (found) {
        solved = newSolved.join("");
        scores[currentPlayer] += letterValue;
        setLetterValue();
        if (!solved.includes("_")) endGame();
    } else {
        switchPlayer();
    }
    updateUI();
}

function solvePhrase() {
    const guess = document.getElementById("solveInput").value.toLowerCase();
    document.getElementById("solveInput").value = "";

    if (guess === phrase) {
        solved = phrase;
        scores[currentPlayer] += 1000;
        endGame();
    } else {
        switchPlayer();
        updateUI();
    }
}

function switchPlayer() {
    currentPlayer = currentPlayer === 1 ? 2 : 1;
}

function endGame() {
    document.getElementById("phrase").textContent =
        `🎉 SOLVED: ${phrase}`;
    updateUI();
}

// ===== RESTART =====
function restartGame() {
    startGame();
}

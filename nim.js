let pile = 0;
let playerTurn = true;
let playerScore = 0;
let botScore = 0;

// Start first game
startRound();

function startRound() {
    pile = Math.floor(Math.random() * 41) + 10; // 10–50
    playerTurn = Math.random() < 0.5;
    updateUI();
    if (!playerTurn) botMove();
}

function updateUI() {
    document.getElementById("pile").textContent =
        `Pile: ${pile} pieces`;

    document.getElementById("status").textContent =
        playerTurn ? "Your turn" : "Bot's turn";

    document.getElementById("pScore").textContent = playerScore;
    document.getElementById("bScore").textContent = botScore;

    renderControls();
}

function renderControls() {
    const controls = document.getElementById("controls");
    controls.innerHTML = "";

    if (!playerTurn || pile <= 0) return;

    const max = Math.max(1, Math.floor(pile / 2));

    for (let i = 1; i <= max; i++) {
        const btn = document.createElement("button");
        btn.textContent = `Take ${i}`;
        btn.onclick = () => playerMove(i);
        controls.appendChild(btn);
    }
}

function playerMove(amount) {
    pile -= amount;
    playerTurn = false;
    checkEnd();
    updateUI();
    if (!playerTurn) setTimeout(botMove, 600);
}

/* ===== SMART BOT (optimal strategy) ===== */
function botMove() {
    if (pile <= 0) return;

    const max = Math.max(1, Math.floor(pile / 2));
    let remove = 1;

    for (let k = 6; k >= 1; k--) {
        const target = (1 << k) - 1; // 2^k − 1
        if (target < pile) {
            const r = pile - target;
            if (r >= 1 && r <= max) {
                remove = r;
                break;
            }
        }
    }

    pile -= remove;
    playerTurn = true;
    checkEnd();
    updateUI();
}

function checkEnd() {
    if (pile <= 0) {
        if (playerTurn) {
            botScore++;
            alert("Bot wins this round!");
        } else {
            playerScore++;
            alert("You win this round!");
        }
        startRound();
    }
}

/* ===== Restart Button ===== */
function restartGame() {
    playerScore = 0;
    botScore = 0;
    startRound();
}

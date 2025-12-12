let clicks = 0;
let timeLeft = 5;
let gameActive = false;
let timerInterval = null;

function startGame() {
    clicks = 0;
    timeLeft = 5;
    gameActive = true;

    document.getElementById('score').textContent = 'Clicks: 0';
    document.getElementById('timer').textContent = '5.00';
    document.getElementById('message').innerHTML = '<div class="message info">Game started! Click as fast as you can!</div>';
    document.getElementById('clickArea').style.pointerEvents = 'auto';
    document.getElementById('clickArea').style.opacity = '1';

    const startTime = Date.now();
    const endTime = startTime + 5000;

    timerInterval = setInterval(() => {
        const now = Date.now();
        const remaining = Math.max(0, (endTime - now) / 1000);

        document.getElementById('timer').textContent = remaining.toFixed(2);

        if (remaining <= 0) {
            endGame();
        }
    }, 10);
}

function endGame() {
    gameActive = false;
    clearInterval(timerInterval);

    document.getElementById('clickArea').style.pointerEvents = 'none';
    document.getElementById('clickArea').style.opacity = '0.6';

    const cps = (clicks / 5).toFixed(2);
    document.getElementById('message').innerHTML =
        `<div class="message success">Game Over! You clicked ${clicks} times!<br>That's ${cps} clicks per second!</div>`;
}

function handleClick() {
    if (gameActive) {
        clicks++;
        document.getElementById('score').textContent = `Clicks: ${clicks}`;
    }
}

window.onload = function() {
    document.getElementById('clickArea').style.pointerEvents = 'none';
    document.getElementById('clickArea').style.opacity = '0.6';
};

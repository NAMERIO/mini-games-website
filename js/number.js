let randomNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

function checkGuess() {
    const guess = parseInt(document.getElementById('guessInput').value);
    const messageDiv = document.getElementById('message');

    if (isNaN(guess) || guess < 1 || guess > 10) {
        messageDiv.innerHTML = '<div class="message info">Please enter a number between 1 and 10!</div>';
        return;
    }

    attempts++;
    document.getElementById('attempts').textContent = `Attempts: ${attempts}`;

    if (guess === randomNumber) {
        messageDiv.innerHTML = `<div class="message success">Correct! You guessed it in ${attempts} attempts!</div>`;
    } else if (guess < randomNumber) {
        messageDiv.innerHTML = '<div class="message error">Too low! Try again.</div>';
    } else {
        messageDiv.innerHTML = '<div class="message error">Too high! Try again.</div>';
    }

    document.getElementById('guessInput').value = '';
}

function newGame() {
    randomNumber = Math.floor(Math.random() * 10) + 1;
    attempts = 0;
    document.getElementById('attempts').textContent = 'Attempts: 0';
    document.getElementById('message').innerHTML = '<div class="message info">New game started! Guess a number between 1 and 10.</div>';
    document.getElementById('guessInput').value = '';
}

document.getElementById('guessInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkGuess();
    }
});

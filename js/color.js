const colors = [
    { name: 'red', code: '#FF0000' },
    { name: 'blue', code: '#0000FF' },
    { name: 'green', code: '#00FF00' },
    { name: 'yellow', code: '#FFFF00' },
    { name: 'purple', code: '#800080' },
    { name: 'orange', code: '#FFA500' },
    { name: 'pink', code: '#FFC0CB' },
    { name: 'brown', code: '#A52A2A' },
    { name: 'black', code: '#000000' },
    { name: 'white', code: '#FFFFFF' }
];

let currentColor = null;
let score = 0;

function displayColor() {
    const randomIndex = Math.floor(Math.random() * colors.length);
    currentColor = colors[randomIndex];
    document.getElementById('colorBox').style.backgroundColor = currentColor.code;
    document.getElementById('guessInput').value = '';
    document.getElementById('message').innerHTML = '';
}

function checkGuess() {
    const guess = document.getElementById('guessInput').value.toLowerCase().trim();
    const messageDiv = document.getElementById('message');

    if (guess === '') {
        messageDiv.innerHTML = '<div class="message info">Please enter a color name!</div>';
        return;
    }

    if (guess === currentColor.name) {
        score++;
        messageDiv.innerHTML = '<div class="message success">Correct! Well done!</div>';
        document.getElementById('score').textContent = `Score: ${score}`;
    } else {
        messageDiv.innerHTML = `<div class="message error">Wrong! The correct answer was: ${currentColor.name}</div>`;
    }
}

function newColor() {
    displayColor();
}

document.getElementById('guessInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkGuess();
    }
});

window.onload = displayColor;

const emojis = [
    { emoji: '😀', name: 'smile' },
    { emoji: '😂', name: 'laugh' },
    { emoji: '😍', name: 'love' },
    { emoji: '😢', name: 'sad' },
    { emoji: '😡', name: 'angry' },
    { emoji: '😎', name: 'cool' },
    { emoji: '🤔', name: 'thinking' },
    { emoji: '😴', name: 'sleeping' },
    { emoji: '🤗', name: 'hug' },
    { emoji: '😱', name: 'shocked' },
    { emoji: '🎉', name: 'party' },
    { emoji: '❤️', name: 'heart' },
    { emoji: '🔥', name: 'fire' },
    { emoji: '⭐', name: 'star' },
    { emoji: '🌈', name: 'rainbow' }
];

let currentEmoji = null;
let score = 0;

function displayEmoji() {
    const randomIndex = Math.floor(Math.random() * emojis.length);
    currentEmoji = emojis[randomIndex];
    document.getElementById('emojiDisplay').textContent = currentEmoji.emoji;
    document.getElementById('guessInput').value = '';
    document.getElementById('message').innerHTML = '';
}

function checkGuess() {
    const guess = document.getElementById('guessInput').value.toLowerCase().trim();
    const messageDiv = document.getElementById('message');

    if (guess === '') {
        messageDiv.innerHTML = '<div class="message info">Please enter an emoji name!</div>';
        return;
    }

    if (guess === currentEmoji.name) {
        score++;
        messageDiv.innerHTML = '<div class="message success">Correct! Well done!</div>';
        document.getElementById('score').textContent = `Score: ${score}`;
    } else {
        messageDiv.innerHTML = `<div class="message error">Wrong! The correct answer was: ${currentEmoji.name}</div>`;
    }
}

function nextEmoji() {
    displayEmoji();
}

document.getElementById('guessInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        checkGuess();
    }
});

window.onload = displayEmoji;

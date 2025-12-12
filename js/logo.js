const logos = [
    { name: 'google', file: '../images/logos/google.png' },
    { name: 'nike', file: '../images/logos/nike.png' },
    { name: 'mcdonalds', file: '../images/logos/mcdonalds.png' },
    { name: 'adidas', file: '../images/logos/adidas.png' },
    { name: 'ford', file: '../images/logos/ford.png' }
];

let currentLogoIndex = 0;
let score = 0;

function loadLogo() {
    const logoImage = document.getElementById('logoImage');
    logoImage.src = logos[currentLogoIndex].file;
    document.getElementById('guessInput').value = '';
    document.getElementById('message').innerHTML = '';
}

function checkGuess() {
    const guess = document.getElementById('guessInput').value.toLowerCase().trim();
    const correctAnswer = logos[currentLogoIndex].name.toLowerCase();
    const messageDiv = document.getElementById('message');

    if (guess === '') {
        messageDiv.innerHTML = '<div class="message info">Please enter a guess!</div>';
        return;
    }

    if (guess === correctAnswer) {
        score++;
        messageDiv.innerHTML = '<div class="message success">Correct! Well done!</div>';
        document.getElementById('score').textContent = `Score: ${score}`;
    } else {
        messageDiv.innerHTML = `<div class="message error">Wrong! The correct answer was: ${logos[currentLogoIndex].name}</div>`;
    }
}

function nextLogo() {
    currentLogoIndex = (currentLogoIndex + 1) % logos.length;
    loadLogo();
}

window.onload = loadLogo;

const generateBtn = document.getElementById('generate-btn');
const gameTypeSelect = document.getElementById('game-type');
const numbersContainer = document.getElementById('numbers-container');

function generateLotteryNumbers() {
    const gameType = gameTypeSelect.value;
    let count = 6;
    let maxNumber = 49;

    if (gameType === '5-35') {
        count = 5;
        maxNumber = 35;
    } else if (gameType === '6-55') {
        count = 6;
        maxNumber = 55;
    }

    let numbers = [];
    while (numbers.length < count) {
        let rand = Math.floor(Math.random() * maxNumber) + 1;
        if (!numbers.includes(rand)) {
            numbers.push(rand);
        }
    }

    // Sort numbers lowest to highest
    numbers.sort((a, b) => a - b);

    // Render the balls
    numbersContainer.innerHTML = '';
    numbers.forEach((num, index) => {
        setTimeout(() => {
            const ball = document.createElement('span');
            ball.className = 'ball';
            ball.innerText = num < 10 ? '0' + num : num;
            numbersContainer.appendChild(ball);
        }, index * 100); // Stagger the animation effect
    });
}

generateBtn.addEventListener('click', generateLotteryNumbers);
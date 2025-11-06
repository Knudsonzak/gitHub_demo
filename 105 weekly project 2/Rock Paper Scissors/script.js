var rpsDatabase = {
    'rock': {'scissors': 1, 'rock': 0.5, 'paper': 0},
    'paper': {'rock': 1, 'paper': 0.5, 'scissors': 0},
    'scissors': {'paper': 1, 'scissors': 0.5, 'rock': 0}
};

let history = [];
let playerScore = 0;
let computerScore = 0;

function play(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    const result = rpsDatabase[playerChoice][computerChoice];
    
    if (result === 1) playerScore++;
    else if (result === 0) computerScore++;
    
    const round = history.length + 1;
    history.push(`${round}. You - ${playerChoice}, Computer - ${computerChoice}`);
    
    updateDisplay(playerChoice, computerChoice, result);
}

function updateDisplay(player, computer, result) {
    let message = result === 1 ? 'You Win!' : result === 0 ? 'Computer Wins!' : 'Tie!';
    document.getElementById('result').innerHTML = `<strong>${message}</strong><br>You: ${player} vs Computer: ${computer}`;
    
    document.getElementById('score').textContent = `You: ${playerScore}, Computer: ${computerScore}`;
    
    document.getElementById('history').innerHTML = history.map(h => `<div class="history-item">${h}</div>`).reverse().join('');
}
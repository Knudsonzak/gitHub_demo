let orgColors = [];

function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    orgColors.push(`rgb(${r},${g},${b})`);
    return `rgb(${r},${g},${b})`;
}

function changeToRed() {
    let buttons = document.querySelectorAll('.btns button');
    buttons.forEach(button => {
        button.style.backgroundColor = 'red';
    });
}

function changeToGreen() {
    let buttons = document.querySelectorAll('.btns button');
    buttons.forEach(button => {
        button.style.backgroundColor = 'green';
    });
}

function changeToBlue() {
    let buttons = document.querySelectorAll('.btns button');
    buttons.forEach(button => {
        button.style.backgroundColor = 'blue';
    });
}
function changeToRandom() {
    let buttons = document.querySelectorAll('.btns button');
    buttons.forEach(button => {
        button.style.backgroundColor = randomColor();
    });
}

function resetColors() {
    let buttons = document.querySelectorAll('.btns button');
    buttons.forEach((button, index) => {
        button.style.backgroundColor = orgColors[index];
    });
}

console.log(orgColors);
let buttonsContainer = document.querySelector('.btns');

for (let i = 1; i <= 10; i++) {
    let button = document.createElement('button');
    button.innerText = 'Button ' + i;
    button.style.backgroundColor = randomColor();
    button.style.margin = '5px';

    buttonsContainer.appendChild(button);
}

let colorsContainer = document.querySelector('.colors');


let RedBtn = document.createElement('button');
RedBtn.innerText = 'Red';
RedBtn.style.backgroundColor = 'red';
RedBtn.style.margin = '5px';
RedBtn.onclick = changeToRed;
colorsContainer.appendChild(RedBtn);

let GreenBtn = document.createElement('button');
GreenBtn.innerText = 'Green';
GreenBtn.style.backgroundColor = 'green';
GreenBtn.style.margin = '5px';
GreenBtn.onclick = changeToGreen;
colorsContainer.appendChild(GreenBtn);

let BlueBtn = document.createElement('button');
BlueBtn.innerText = 'Blue';
BlueBtn.style.backgroundColor = 'blue';
BlueBtn.style.margin = '5px';
BlueBtn.onclick = changeToBlue;
colorsContainer.appendChild(BlueBtn);

let RandBtn = document.createElement('button');
RandBtn.innerText = 'Random';
RandBtn.style.backgroundColor = 'purple';
RandBtn.onclick = changeToRandom;
RandBtn.style.margin = '5px';
colorsContainer.appendChild(RandBtn);


let resetBtn = document.createElement('button');
resetBtn.innerText = 'Reset';
resetBtn.style.backgroundColor = 'gray';
resetBtn.style.margin = '5px';
resetBtn.onclick = resetColors;
colorsContainer.appendChild(resetBtn);

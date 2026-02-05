const gmailInput = document.querySelector('#gmail_input'); 
const gmailButton = document.querySelector('#gmail_button'); 
const gmailResult = document.querySelector('#gmail_result'); 

const parent = document.querySelector('.parent_block'); 
const child = document.querySelector('.child_block'); 

const secondsBlock = document.querySelector('#seconds');
const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');

const regExp = /^[a-zA-Z0-9.]{6,}@gmail.com$/; 

gmailButton.onclick = () => { 
    if (regExp.test(gmailInput.value)) { 
        gmailResult.innerHTML = 'OK'; 
        gmailResult.style.color = 'green'; 
    } else { 
        gmailResult.innerHTML = 'ERROR'; 
        gmailResult.style.color = 'red'; 
    } 
}

let positionX = 0;
let positionY = 0;

const maxX = parent.clientWidth - child.clientWidth;
const maxY = parent.clientHeight - child.clientHeight;


const move = () => {
    if (positionY === 0 && positionX < maxX) {
        positionX++;
    } else if (positionX === maxX && positionY < maxY) {
        positionY++;
    } else if (positionY === maxY && positionX > 0) {
        positionX--;
    } else if (positionX === 0 && positionY > 0) {
        positionY--;
    }

    child.style.left = `${positionX}px`;
    child.style.top = `${positionY}px`;

    requestAnimationFrame(move);
};

move();

let seconds = 0;
let intervalId = null;

const updateTime = () => {
    seconds++;
    secondsBlock.textContent = seconds;
};

startBtn.addEventListener('click', () => {
    if (intervalId !== null) return; 

    intervalId = setInterval(updateTime, 1000);
});

stopBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
});

resetBtn.addEventListener('click', () => {
    clearInterval(intervalId);
    intervalId = null;
    seconds = 0;
    secondsBlock.textContent = seconds;
});


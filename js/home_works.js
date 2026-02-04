const gmailInput = document.querySelector('#gmail_input'); 
const gmailButton = document.querySelector('#gmail_button'); 
const gmailResult = document.querySelector('#gmail_result'); 
const parent = document.querySelector('.parent_block'); 
const child = document.querySelector('.child_block'); 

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

let position = 0;

const maxPosition = parent.clientWidth - child.clientWidth;

const moveRight = () => {
    if (position < maxPosition) {
        position++;
        child.style.left = `${position}px`;
        requestAnimationFrame(moveRight);
    }
};

moveRight();

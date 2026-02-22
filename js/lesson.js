const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneResult = document.querySelector('#phone_result');

const regExp = /^\+996 [2579]\d{2} \d{2} \d{2} \d{2}$/

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.innerHTML = 'OK';
        phoneResult.style.color = 'green';
    } else {
        phoneResult.innerHTML = 'ERROR';
        phoneResult.style.color = 'red';
    }
}


const tabContentBlocks = document.querySelectorAll('.tab_content_block');
const tabContentItems = document.querySelectorAll('.tab_content_item');
const tabContentItemsParent = document.querySelector('.tab_content_items');

let index = 0

const hide = () => {
    tabContentBlocks.forEach((block) => {
        block.style.display = 'none';
    })
    tabContentItems.forEach((button) => {
        button.classList.remove('tab_content_item_active');
    })
}

const show = (i = 0) => {
    tabContentBlocks[i].style.display = 'block';
    tabContentItems[i].classList.add('tab_content_item_active');
}


hide();
show();

const autoTabSlider = (i = 0) => {
    setInterval(() => {
        i++
        if (i > tabContentBlocks.length - 1) {
            i = 0
        }
        hide();
        show(i);
    }, 3000)
}

autoTabSlider(index);

tabContentItemsParent.onclick = (event) => {
    if (event.target.tagName.toLowerCase() === 'button') {
        tabContentItems.forEach((button, index) => {
            if (button === event.target) {
                hide();
                show(index);
            }
        })
    }
}

//CONVERTER

const someInput = document.querySelector('#som');
const usdInput = document.querySelector('#usd');
const eurInput = document.querySelector('#eur');

const converter = (element, target) => {
    element.oninput = () => {
        const xhr = new XMLHttpRequest();
        xhr.open('GET', '../data/converter.json');
        xhr.setRequestHeader('Content-type', 'application/json');
        xhr.send();

        xhr.onload = () => {
            const data = JSON.parse(xhr.response);
            if (element.id === 'som') {
                target.value = (element.value / data.usd).toFixed(2);
                eur.value = (element.value / data.eur).toFixed(2);

            }

            if (element.id === 'usd') {
                target.value = (element.value * data.usd).toFixed(2);
                eur.value = ((element.value * data.usd) / data.eur).toFixed(2);

            }

            if (element.id === 'eur') {
                som.value = (element.value * data.eur).toFixed(2);
                usd.value = ((element.value * data.eur) / data.usd).toFixed(2);
            }

           if (element.value === '') {
                som.value = '';
                usd.value = '';
                eur.value = '';
            }
        }
    }
}

converter(someInput, usdInput,eurInput);
converter(usdInput, someInput,eurInput);
converter(eurInput, someInput,usdInput);


//CARD SWITCHER

const card = document.querySelector('.card');
const btnNext = document.querySelector('#btn-next');
const btnPrev = document.querySelector('#btn-prev');

let cardId = 1;
const maxCardId = 200;

const getCard = () => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${cardId}`)
        .then(response => response.json())
        .then(data => {
            const {title, id, completed} = data
            const completedTitle = completed ? 'yes' : 'no'
            const completedColor = completed ? 'green' : 'red'

            card.innerHTML = `
                <p>${title}</p>
                <p style="color: ${completedColor}">
                    ${completedTitle}
                </p>
                <span>${id}</span>
            `
        })
}

getCard();

btnNext.onclick = () => {
    cardId++
    if (cardId > maxCardId) {
        cardId = 1
    }
    getCard();
}

btnPrev.onclick = () => {
    cardId--
    if (cardId < 1) {
        cardId = maxCardId
    }
    getCard();
}

fetch(`https://jsonplaceholder.typicode.com/posts`)
    .then(response => response.json())
    .then(data => console.log(data));

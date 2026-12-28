// INTERFACE

const btnDigits = document.querySelectorAll(".btn-digit");
const btnOperations = document.querySelectorAll(".btn-operation");

let divDisplay = document.querySelector(".div-display");

function callbackClickBtnDigit(event) {
    const digit = event
        .target
        .textContent;

    if(divDisplay.textContent === '0') {
        divDisplay.textContent = "";
    }

    divDisplay.textContent += digit;
}

function callbackClickBtnOperation(event) {
    const btnText = event
        .target
        .textContent;

    if(btnText === "DEL") {
        eventDel();
    }
    else if(btnText === "CLEAR") {
        eventClear();
    }
    else if(btnText === '=') {
        eventEqual();
    }
    else if ((divDisplay.textContent != '0') && (operator === '')) {
        eventOperation(btnText);
    }
}

function eventDel() {
    let textDisplay = divDisplay.textContent;

    textDisplay = textDisplay.slice(
        0, 
        textDisplay.length - 1
    );

    if(textDisplay === '') {
        textDisplay = '0';
    }

    divDisplay.textContent = textDisplay;
}

function eventClear() {
    divDisplay.textContent = "0";
    a = 0;
    b = 0;
    operator = '';
}

function eventEqual() {
    let number = Number.parseFloat(
        getSecondNumber()
    );

    if(number) {
        // Calculate
        b = number;
        a = operate(); 

        // Display
        divDisplay.textContent = a;

        // Prepare for next calculations
        b = 0;
        operator = '';
    }
}

function eventOperation(btnText) {
    a = Number.parseFloat(
        divDisplay.textContent
    );

    operator = btnText;
    divDisplay.textContent += ` ${btnText} `;
}

function getSecondNumber() {
    const POS_NUM = 2;

    let values = divDisplay
        .textContent
        .split(' ');

    return values[POS_NUM];
}

for(btn of btnDigits) {
    btn.addEventListener("click", callbackClickBtnDigit);
}

for(btn of btnOperations) {
    btn.addEventListener("click", callbackClickBtnOperation);
}

// FUNCTIONALITY

let a = 0;
let b = 0;
let operator = '';

function add(a, b) {
    return a + b;
}

function substract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate() {
    switch(operator) {
        case '+': return add(a, b); break;
        case '-': return substract(a, b); break;
        case '*': return multiply(a, b); break;
        case '/': return divide(a, b); break;
        default: alert("Operation not suported!: ", operator);
    }
}
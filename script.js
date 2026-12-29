// INTERFACE

const POS_SECOND = 2;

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
    else if (divDisplay.textContent != '0') {
        eventOperation(btnText);
    }
}

function eventDel() {
    let textDisplay = divDisplay.textContent;
    let pos_del = textDisplay.length - 1;
    let value_delete = textDisplay[pos_del];

    if(value_delete === ' ') { 
        // We are deleting an operator
        pos_del -= 2;
        value_delete = textDisplay[pos_del];
        operator = '';
    }

    textDisplay = textDisplay.slice(0, pos_del);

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

// Return true if there is a valid input
function eventEqual() {
    let number = getNumber(POS_SECOND);

    if(number) {
        // Calculate
        b = number;
        a = operate(); 

        // Display
        divDisplay.textContent = a;

        // Prepare for next calculations
        b = 0;
        operator = '';

        return true;
    }

    return false;
}

function eventOperation(btnText) {
    if(operator != '') {
        const valid_input = eventEqual();

        if(!valid_input) {
            // Avoid to have multiple operators together.
            return;
        }
    }

    a = Number.parseFloat(
        divDisplay.textContent
    );

    operator = btnText;
    divDisplay.textContent += ` ${btnText} `;
}

function getNumber(pos) {
    let values = divDisplay
        .textContent
        .split(' ');

    return Number.parseFloat(
        values[pos]
    );
}

function isOperator(btnText) {
    return btnText === '+' ||
        btnText === '-' ||
        btnText === '*' ||
        btnText === '/';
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
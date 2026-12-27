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
        case '+': add(a, b); break;
        case '-': substract(a, b); break;
        case '*': multiply(a, b); break;
        case '/': divide(a, b); break;
        default: alert("Operation not suported!: ", operator);
    }
}
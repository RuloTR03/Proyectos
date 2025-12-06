let total = 0;
let operador = null;

const display = document.querySelector('.screen');
const botones = document.querySelectorAll('.calc-button');

function actualizarDisplay(value) {

    if(display.textContent == '0' || operadorActivo) {
        display.textContent = value;
        operadorActivo = false;
    }
    else {
        display.textContent += value;
    }
}

function calcular() {
    const currentValue = parseFloat(display.textContent);
    switch(operador) {
        case '+':
            total += currentValue;
            break;
        case '-':
            total -= currentValue;
            break;
        case '*':
            total *= currentValue;
            break;
        case '/':
            total /= currentValue;
            break;
        default:
            total = currentValue;
    }
    operador = null;
    display.textContent = total;
}

function manejarOperador(op) {

    if(operador !== null) {
    calcular();
    } else {
        total = parseFloat(display.textContent);
    }
    operador = op;
    operadorActivo = true;
}

function limpiar(){
    total = 0;
    operador = null;
    display.textContent = '0';
}

botones.forEach(boton =>{
 boton.addEventListener('click', () => {
    const valor = boton.textContent;
    
        if(!isNaN(valor)) {
            // Si es número
            actualizarDisplay(valor);
        } else {
        switch(valor) {
            case'+':
                manejarOperador('+');
                break;
            case'-':
                manejarOperador('-');
                break;
            case'*':
                manejarOperador('*');
                break;
            case'/':
                manejarOperador('/');
                break;
            case'=':
                calcular();
                
                break;
            case'C':
                limpiar();
                break;
        }
    }
})});

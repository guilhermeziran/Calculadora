let display = document.getElementById('resultado');
let equation = document.getElementById('equacao');

function insert(num) {
    let value = typeof num === 'object' ? num.innerHTML : String(num);

    if (value === '×') value = '*';
    else if (value === '÷') value = '/';
    else if (value === ',') value = '.';

    equation.textContent += value;
    display.textContent = '';
}

function point() {
    insert(',');
}

function divisao() {
    insert('÷');
}

function apagar() {
    equation.textContent = equation.textContent.slice(0, -1);  // ← textContent
}

function limparTudo() {
    equation.textContent = '';
    display.textContent = '';
}

function calcular(returnValue = false) {
    let expression = equation.textContent;
    if (!expression) return null;

    expression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.');

    try {
        let result = Function('"use strict"; return (' + expression + ')')();
        if (returnValue) return result;
        display.textContent = result; 
        return result;
    } catch (e) {
        display.textContent = 'Erro';
        return null;
    }
}
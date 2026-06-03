let display = document.getElementById('resultado');
let equation = document.getElementById('equacao');

function insert(num) {
    let value = typeof num === 'object' ? num.innerHTML : num;

    if (value === '×') value = '*';
    else if (value === '÷') value = '/';
    else if (value === ',') value = '.';

    equation.innerHTML += value;
    display.innerHTML = '';
}

function point() {
    insert(',');
}

function divisao() {
    insert('÷');
}

function apagar() {
    equation.innerHTML = equation.innerHTML.slice(0, -1);
}

function limparTudo() {
    equation.innerHTML = '';
    display.innerHTML = '';
}

function calcular(returnValue = false) {
    let expression = equation.innerHTML;
    if (!expression) return null;

    expression = expression.replace(/×/g, '*').replace(/÷/g, '/').replace(/,/g, '.');

    try {
        let result = Function('"use strict"; return (' + expression + ')')();
        if (returnValue) return result;
        display.innerHTML = result;
        return result;
    } catch (e) {
        display.innerHTML = 'Erro';
        return null;
    }
}
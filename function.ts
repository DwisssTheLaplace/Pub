/**
 * Exercício 01 – Função de saudação
 * Criar uma função que exibe "Olá, Mundo!".
 */
function say() {
    console.log("Olá Mundo!");
}
console.log(say);

/**
 * Exercício 02 – Função com parâmetro
 * Criar uma função que receba um nome e exiba "Olá, <nome>".
 */
function nome(nome){
    console.log(`Olá ${nome}!`);
}
console.log(nome('Eduardo'));
/**
 * Exercício 03 – Função com retorno
 * Criar uma função que receba dois números e retorne a soma.
 */
function soma(v1, v2){
    return v1 + v2;
}
console.log(soma(3, 5));
/**
 * Exercício 04 – Função de subtração
 * Criar uma função que receba dois números e retorne a subtração.
 */
function subtração(v1, v2) {
    return v1 - v2;
}
console.log(subtração(3, 2));

/**
 * Exercício 05 – Função de multiplicação
 * Criar uma função que receba dois números e retorne a multiplicação.
 */
function multiplicação(v1, v2) {
    return v1 * v2;
}
console.log(multiplicação(3, 7));

/**
 * Exercício 06 – Função de divisão
 * Criar uma função que receba dois números e retorne a divisão.
 */
function div(v1, v2){
    return v1 / v2;
}
console.log(div(3, 7));
/**
 * Exercício 07 – Função dobro
 * Criar uma função que receba um número e retorne o dobro dele.
 */
function dobro(v1) {
    return v1 * 2;
}
console.log(dobro(4));
/**
 * Exercício 08 – Função par ou ímpar
 * Criar uma função que receba um número e diga se é par ou ímpar.
 */
function pOi(number) {
    if (number % 2 == 0) {
        console.log('par');
    } else {
        console.log('impar');
    }
}
console.log(pOi(3));
/**
 * Exercício 09 – Função média de notas
 * Criar uma função que receba 3 notas e retorne a média.
 */
function m3(m1, m2, m3) {
    let media = (m1 + m2 + m3) / 3;
    return media;
}
console.log(m3(4, 3, 7));
/**
 * Exercício 10 – Função aprovação
 * Criar uma função que receba nota e faltas e retorne "Aprovado" ou "Reprovado".
 */
function aprov(m1, m2, m3, faltas){
    let media = (m1 + m2 + m3) / 3;
    if (media >= 4 && faltas <= 10) {
        return 'Aprovado';
    } else {
        return 'Reprovado';
    }
}
console.log(aprov(4, 7, 3, 9));
/**
 * Exercício 11 – Função fatorial
 * Criar uma função que calcule o fatorial de um número.
 * Ex: 5! = 5*4*3*2*1 = 120
 */

function fatorial(vetor: number) {
    let valor = 1;
    for (let i = vetor; i > 1; i = i - 1) {
        valor *= i;
    }
    return valor;
}
console.log(fatorial(3));
/**
 * Exercício 12 – Função juros simples
 * Valor Final = Capital + (Capital * Taxa * Tempo)
 */
function jSimples(capital, taxa, tempo) {
    return (capital + (capital * (taxa / 100) * tempo));
}
console.log(jSimples(300, 5, 1));
/**
 * Exercício 13 – Conversão Celsius → Fahrenheit
 * F = C * 1.8 + 32
 */
function cToF(celsius) {
    return (celsius * 1.8) + 32;
}
console.log(cToF(15));
/**
 * Exercício 14 – Função calculadora
 * Criar uma função que recebe dois números e um operador (+, -, *, /).
 */
function calculadora(n1, n2, operador) {
    if (operador == '+') {
        return n1 + n2;
    } else if (operador == '-') {
        return n1 - n2;
    } else if (operador == '*') {
        return n1 * n2;
    } else if (operador == '/') {
        return n1 / n2;
    } else {
        return 'invalido';
    }
}
console.log(calculadora(7, 3, '+'));

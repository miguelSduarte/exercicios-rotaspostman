/* 
   EXERCÍCIOS DE OPERADORES ARITMÉTICOS (7 EXERCÍCIOS)
*/

// 1. Soma
function exercicio1(n1 = 10, n2 = 5) {
    return { operacao: "Soma", n1, n2, resultado: n1 + n2 };
}

// 2. Subtração
function exercicio2(n1 = 10, n2 = 5) {
    return { operacao: "Subtração", n1, n2, resultado: n1 - n2 };
}

// 3. Multiplicação
function exercicio3(n1 = 10, n2 = 5) {
    return { operacao: "Multiplicação", n1, n2, resultado: n1 * n2 };
}

// 4. Divisão
function exercicio4(n1 = 10, n2 = 5) {
    if (n2 === 0) return { operacao: "Divisão", erro: "Divisão por zero não é permitida." };
    return { operacao: "Divisão", n1, n2, resultado: n1 / n2 };
}

// 5. Raiz Quadrada
function exercicio5(numero = 25) {
    return { operacao: "Raiz Quadrada", numero, resultado: Math.sqrt(numero) };
}

// 6. Potência
function exercicio6(base = 2, expoente = 3) {
    return { operacao: "Potência", base, expoente, resultado: Math.pow(base, expoente) };
}

// 7. Resto da Divisão (Módulo)
function exercicio7(n1 = 10, n2 = 3) {
    return { operacao: "Módulo (Resto da Divisão)", n1, n2, resultado: n1 % n2 };
}

module.exports = { exercicio1, exercicio2, exercicio3, exercicio4, exercicio5, exercicio6, exercicio7 };

/* 
   EXERCÍCIOS DE OPERADORES RELACIONAIS (6 EXERCÍCIOS)
*/

// 1. Maior que (>)
function exercicio1(a = 10, b = 5) {
    return { operacao: "Maior que (>)", a, b, resultado: a > b };
}

// 2. Menor que (<)
function exercicio2(a = 10, b = 5) {
    return { operacao: "Menor que (<)", a, b, resultado: a < b };
}

// 3. Maior ou Igual (>=)
function exercicio3(a = 10, b = 5) {
    return { operacao: "Maior ou Igual (>=)", a, b, resultado: a >= b };
}

// 4. Menor ou Igual (<=)
function exercicio4(a = 10, b = 5) {
    return { operacao: "Menor ou Igual (<=)", a, b, resultado: a <= b };
}

// 5. Igual (==)
function exercicio5(a = 10, b = 5) {
    return { operacao: "Igual (==)", a, b, resultado: a == b };
}

// 6. Diferente (!=)
function exercicio6(a = 10, b = 5) {
    return { operacao: "Diferente (!=)", a, b, resultado: a != b };
}

module.exports = { exercicio1, exercicio2, exercicio3, exercicio4, exercicio5, exercicio6 };

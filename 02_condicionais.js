/* 
   EXERCÍCIOS DE ESTRUTURA CONDICIONAL (4 EXERCÍCIOS)
*/

// 1. If Simples
function exercicio1(numSimples = 10) {
    if (numSimples > 0) {
        return { numero: numSimples, resultado: "O número é positivo." };
    }
    return { numero: numSimples, resultado: "O número não é positivo." };
}

// 2. If Básico
function exercicio2(idadeBasica = 20) {
    if (idadeBasica >= 18) {
        return { idade: idadeBasica, resultado: "A pessoa é maior de idade." };
    } else {
        return { idade: idadeBasica, resultado: "A pessoa é menor de idade." };
    }
}

// 3. If Composto (Else If)
function exercicio3(numComposto = 0) {
    let resultado;
    if (numComposto > 0) {
        resultado = "O número é positivo.";
    } else if (numComposto < 0) {
        resultado = "O número é negativo.";
    } else {
        resultado = "O número é zero.";
    }
    return { numero: numComposto, resultado };
}

// 4. Operador Ternário
function exercicio4(numTernario = 7) {
    let resultadoTernario = (numTernario % 2 === 0) ? "Par" : "Ímpar";
    return { numero: numTernario, resultado: `O número ${numTernario} é ${resultadoTernario}.` };
}

module.exports = { exercicio1, exercicio2, exercicio3, exercicio4 };

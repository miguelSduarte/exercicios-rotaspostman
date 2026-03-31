/* 
   EXERCÍCIOS DE DECLARAÇÃO DE VARIÁVEIS (3 EXERCÍCIOS)
*/

// Exercício 1: Declaração de Tipos Primitivos
function exercicio1() {
    let nome = "João";
    let idade = 25;
    let gostaDeProgramar = true;
    return { nome, idade, gostaDeProgramar };
}

// Exercício 2: Atribuição e Reatribuição
function exercicio2() {
    let cidade = "São Paulo";
    const cidadeInicial = cidade;
    cidade = "Rio de Janeiro";
    return { cidadeInicial, cidadeAlterada: cidade };
}

// Exercício 3: Constantes
function exercicio3() {
    const PI = 3.14159;
    return { PI };
}

module.exports = { exercicio1, exercicio2, exercicio3 };

/* 
   EXERCÍCIOS DE OPERADORES LÓGICOS (3 EXERCÍCIOS)
*/

// 1. Operador E (&&)
function exercicio1(temDinheiro = true, temCartao = false) {
    return {
        operacao: "E (&&)",
        temDinheiro,
        temCartao,
        resultado: temDinheiro && temCartao
    };
}

// 2. Operador OU (||)
function exercicio2(temDinheiro = true, temCartao = false) {
    return {
        operacao: "OU (||)",
        temDinheiro,
        temCartao,
        resultado: temDinheiro || temCartao
    };
}

// 3. Operador NÃO (!)
function exercicio3(temDinheiro = true) {
    return {
        operacao: "NÃO (!)",
        temDinheiro,
        resultado: !temDinheiro
    };
}

module.exports = { exercicio1, exercicio2, exercicio3 };

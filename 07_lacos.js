/* 
   EXERCÍCIOS DE LAÇOS DE REPETIÇÃO (5 EXERCÍCIOS)
*/

// 1. While
function exercicio1(limite = 5) {
    let sequencia = [];
    let i = 1;
    while (i <= limite) {
        sequencia.push(i);
        i++;
    }
    return { laco: "while", limite, sequencia };
}

// 2. Do-While
function exercicio2(limite = 5) {
    let sequencia = [];
    let i = 1;
    do {
        sequencia.push(i);
        i++;
    } while (i <= limite);
    return { laco: "do-while", limite, sequencia };
}

// 3. For
function exercicio3(limite = 5) {
    let sequencia = [];
    for (let j = 1; j <= limite; j++) {
        sequencia.push(j);
    }
    return { laco: "for", limite, sequencia };
}

// 4. forEach
function exercicio4(frutas = ["Maçã", "Banana", "Laranja"]) {
    let lista = [];
    frutas.forEach(fruta => lista.push(fruta));
    return { laco: "forEach", frutas: lista };
}

// 5. map
function exercicio5(numeros = [1, 2, 3, 4, 5], fator = 2) {
    let multiplicados = numeros.map(num => num * fator);
    return { laco: "map", original: numeros, fator, multiplicados };
}

module.exports = { exercicio1, exercicio2, exercicio3, exercicio4, exercicio5 };

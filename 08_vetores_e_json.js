/* 
   EXERCÍCIOS DE VETORES E JSON (2 EXERCÍCIOS + SÍNTESE DE PRODUTOS)
*/

// 1. Busca em Vetor
function exercicio1(vetor = [10, 20, 30, 40, 50], busca = 30) {
    const encontrado = vetor.includes(busca);
    return {
        vetor,
        busca,
        encontrado,
        mensagem: encontrado
            ? `O número ${busca} foi encontrado no vetor.`
            : `O número ${busca} NÃO foi encontrado no vetor.`
    };
}

// 2. Somatória de Vetor
function exercicio2(vetor = [1, 2, 3, 4, 5]) {
    let somatoria = 0;
    for (let i = 0; i < vetor.length; i++) {
        somatoria += vetor[i];
    }
    return { vetor, somatoria };
}

/* 
   SÍNTESE DE PRODUTOS EM FORMATO DE VETOR DE JSON (5 PRODUTOS COM 5 ATRIBUTOS CADA)
*/
function produtos() {
    return [
        {
            id: 1,
            nome: "Televisão",
            marca: "Samsung",
            preco: 2500.00,
            cor: "Preto",
            emEstoque: true
        },
        {
            id: 2,
            nome: "Sofá",
            marca: "Conforto",
            preco: 1200.00,
            cor: "Cinza",
            material: "Tecido"
        },
        {
            id: 3,
            nome: "Geladeira",
            marca: "Brastemp",
            preco: 3500.00,
            cor: "Branco",
            capacidade: "400L"
        },
        {
            id: 4,
            nome: "Cama",
            marca: "Ortobom",
            preco: 1800.00,
            cor: "Branco",
            tamanho: "Casal"
        },
        {
            id: 5,
            nome: "Notebook",
            marca: "Dell",
            preco: 4500.00,
            cor: "Prata",
            processador: "i7"
        }
    ];
}

module.exports = { exercicio1, exercicio2, produtos };

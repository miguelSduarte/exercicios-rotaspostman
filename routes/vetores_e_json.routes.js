const express = require('express');
const router = express.Router();
const { exercicio1, exercicio2, produtos } = require('../08_vetores_e_json');

/**
 * @route ALL /vetores/exercicio1
 * @desc Exercício 1 - Busca em Vetor: verifica se um número existe no vetor
 */
router.all(['/exercicio1', '/exercicio1/:vetor/:busca', '/exercicio1/:vetor'], (req, res) => {
    let vetorInput = req.params.vetor || req.query.vetor || req.body.vetor;
    const busca = Number(req.params.busca || req.query.busca || req.body.busca) || 30;

    let vetor;
    if (Array.isArray(vetorInput)) {
        vetor = vetorInput.map(Number);
    } else if (typeof vetorInput === 'string') {
        vetor = vetorInput.split(',').map(Number);
    } else {
        vetor = [10, 20, 30, 40, 50];
    }

    res.json(exercicio1(vetor, busca));
});

/**
 * @route ALL /vetores/exercicio2
 * @desc Exercício 2 - Somatória de Vetor: soma todos os elementos do vetor
 */
router.all(['/exercicio2', '/exercicio2/:vetor'], (req, res) => {
    let vetorInput = req.params.vetor || req.query.vetor || req.body.vetor;

    let vetor;
    if (Array.isArray(vetorInput)) {
        vetor = vetorInput.map(Number);
    } else if (typeof vetorInput === 'string') {
        vetor = vetorInput.split(',').map(Number);
    } else {
        vetor = [1, 2, 3, 4, 5];
    }

    res.json(exercicio2(vetor));
});

/**
 * @route GET /vetores/produtos
 * @desc Síntese de Produtos - retorna o vetor de JSON com 5 produtos
 */
router.get('/produtos', (req, res) => {
    res.json(produtos());
});

router.post('/produtos', (req, res) => {
    res.json(produtos());
});
module.exports = router;

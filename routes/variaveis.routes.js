const express = require('express');
const router = express.Router();
const { exercicio1, exercicio2, exercicio3 } = require('../01_variaveis');

/**
 * @route ALL /variaveis/exercicio1
 * @desc Exercício 1 - Declaração de Tipos Primitivos
 */
router.all('/exercicio1', (req, res) => {
    const resultado = exercicio1();
    res.json(resultado);
});

/**
 * @route ALL /variaveis/exercicio2
 * @desc Exercício 2 - Atribuição e Reatribuição
 */
router.all('/exercicio2', (req, res) => {
    const resultado = exercicio2();
    res.json(resultado);
});

/**
 * @route ALL /variaveis/exercicio3
 * @desc Exercício 3 - Constantes (PI)
 */
router.all('/exercicio3', (req, res) => {
    const resultado = exercicio3();
    res.json(resultado);
});

module.exports = router;

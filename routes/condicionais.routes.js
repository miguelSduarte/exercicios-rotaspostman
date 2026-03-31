const express = require('express');
const router = express.Router();
const { exercicio1, exercicio2, exercicio3, exercicio4 } = require('../02_condicionais');

/**
 * @route ALL /condicionais/exercicio1
 * @desc Exercício 1 - If Simples: verifica se um número é positivo
 */
router.all(['/exercicio1', '/exercicio1/:num'], (req, res) => {
    const num = Number(req.params.num || req.query.num || req.body.num) || 10;
    const resultado = exercicio1(num);
    res.json(resultado);
});

/**
 * @route ALL /condicionais/exercicio2
 * @desc Exercício 2 - If Básico: verifica se é maior de idade
 */
router.all(['/exercicio2', '/exercicio2/:idade'], (req, res) => {
    const idade = Number(req.params.idade || req.query.idade || req.body.idade) || 20;
    const resultado = exercicio2(idade);
    res.json(resultado);
});

/**
 * @route ALL /condicionais/exercicio3
 * @desc Exercício 3 - If Composto: verifica se número é positivo, negativo ou zero
 */
router.all(['/exercicio3', '/exercicio3/:num'], (req, res) => {
    const val = req.params.num || req.query.num || req.body.num;
    const num = val !== undefined ? Number(val) : 0;
    const resultado = exercicio3(num);
    res.json(resultado);
});

/**
 * @route ALL /condicionais/exercicio4
 * @desc Exercício 4 - Operador Ternário: verifica se número é par ou ímpar
 */
router.all(['/exercicio4', '/exercicio4/:num'], (req, res) => {
    const num = Number(req.params.num || req.query.num || req.body.num) || 7;
    const resultado = exercicio4(num);
    res.json(resultado);
});

module.exports = router;

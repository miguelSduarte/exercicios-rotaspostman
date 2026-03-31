const express = require('express');
const router = express.Router();
const {
    exercicio1, exercicio2, exercicio3, exercicio4,
    exercicio5, exercicio6, exercicio7
} = require('../03_operadores_aritmeticos');

/**
 * @route ALL /aritmeticos/exercicio1
 * @desc Exercício 1 - Soma
 */
router.all(['/exercicio1', '/exercicio1/:n1/:n2'], (req, res) => {
    const n1 = Number(req.params.n1 || req.query.n1 || req.body.n1) || 10;
    const n2 = Number(req.params.n2 || req.query.n2 || req.body.n2) || 5;
    res.json(exercicio1(n1, n2));
});

/**
 * @route ALL /aritmeticos/exercicio2
 * @desc Exercício 2 - Subtração
 */
router.all(['/exercicio2', '/exercicio2/:n1/:n2'], (req, res) => {
    const n1 = Number(req.params.n1 || req.query.n1 || req.body.n1) || 10;
    const n2 = Number(req.params.n2 || req.query.n2 || req.body.n2) || 5;
    res.json(exercicio2(n1, n2));
});

/**
 * @route ALL /aritmeticos/exercicio3
 * @desc Exercício 3 - Multiplicação
 */
router.all(['/exercicio3', '/exercicio3/:n1/:n2'], (req, res) => {
    const n1 = Number(req.params.n1 || req.query.n1 || req.body.n1) || 10;
    const n2 = Number(req.params.n2 || req.query.n2 || req.body.n2) || 5;
    res.json(exercicio3(n1, n2));
});

/**
 * @route ALL /aritmeticos/exercicio4
 * @desc Exercício 4 - Divisão
 */
router.all(['/exercicio4', '/exercicio4/:n1/:n2'], (req, res) => {
    const n1 = Number(req.params.n1 || req.query.n1 || req.body.n1) || 10;
    const n2 = Number(req.params.n2 || req.query.n2 || req.body.n2) || 5;
    res.json(exercicio4(n1, n2));
});

/**
 * @route ALL /aritmeticos/exercicio5
 * @desc Exercício 5 - Raiz Quadrada
 */
router.all(['/exercicio5', '/exercicio5/:numero'], (req, res) => {
    const numero = Number(req.params.numero || req.query.numero || req.body.numero) || 25;
    res.json(exercicio5(numero));
});

/**
 * @route ALL /aritmeticos/exercicio6
 * @desc Exercício 6 - Potência
 */
router.all(['/exercicio6', '/exercicio6/:base/:expoente'], (req, res) => {
    const base = Number(req.params.base || req.query.base || req.body.base) || 2;
    const expoente = Number(req.params.expoente || req.query.expoente || req.body.expoente) || 3;
    res.json(exercicio6(base, expoente));
});

/**
 * @route ALL /aritmeticos/exercicio7
 * @desc Exercício 7 - Módulo (Resto da Divisão)
 */
router.all(['/exercicio7', '/exercicio7/:n1/:n2'], (req, res) => {
    const n1 = Number(req.params.n1 || req.query.n1 || req.body.n1) || 10;
    const n2 = Number(req.params.n2 || req.query.n2 || req.body.n2) || 3;
    res.json(exercicio7(n1, n2));
});

module.exports = router;

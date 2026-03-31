const express = require('express');
const router = express.Router();
const {
    exercicio1, exercicio2, exercicio3,
    exercicio4, exercicio5, exercicio6
} = require('../04_operadores_relacionais');

/**
 * @route ALL /relacionais/exercicio1
 * @desc Exercício 1 - Maior que (>)
 */
router.all(['/exercicio1', '/exercicio1/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio1(a, b));
});

/**
 * @route ALL /relacionais/exercicio2
 * @desc Exercício 2 - Menor que (<)
 */
router.all(['/exercicio2', '/exercicio2/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio2(a, b));
});

/**
 * @route ALL /relacionais/exercicio3
 * @desc Exercício 3 - Maior ou Igual (>=)
 */
router.all(['/exercicio3', '/exercicio3/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio3(a, b));
});

/**
 * @route ALL /relacionais/exercicio4
 * @desc Exercício 4 - Menor ou Igual (<=)
 */
router.all(['/exercicio4', '/exercicio4/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio4(a, b));
});

/**
 * @route ALL /relacionais/exercicio5
 * @desc Exercício 5 - Igual (==)
 */
router.all(['/exercicio5', '/exercicio5/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio5(a, b));
});

/**
 * @route ALL /relacionais/exercicio6
 * @desc Exercício 6 - Diferente (!=)
 */
router.all(['/exercicio6', '/exercicio6/:a/:b'], (req, res) => {
    const a = Number(req.params.a || req.query.a || req.body.a) || 10;
    const b = Number(req.params.b || req.query.b || req.body.b) || 5;
    res.json(exercicio6(a, b));
});

module.exports = router;

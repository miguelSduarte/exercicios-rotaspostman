const express = require('express');
const router = express.Router();
const { exercicio1, exercicio2, exercicio3 } = require('../05_operadores_logicos');

// Função auxiliar para converter entrada em booleano
const parseBool = (val, defaultVal) => {
    if (val === undefined || val === null) return defaultVal;
    if (typeof val === 'boolean') return val;
    return val === 'true';
};

/**
 * @route ALL /logicos/exercicio1
 * @desc Exercício 1 - Operador E (&&): verifica se tem dinheiro E cartão
 */
router.all(['/exercicio1', '/exercicio1/:temDinheiro/:temCartao', '/exercicio1/:temDinheiro'], (req, res) => {
    const temDinheiro = parseBool(req.params.temDinheiro || req.query.temDinheiro || req.body.temDinheiro, true);
    const temCartao = parseBool(req.params.temCartao || req.query.temCartao || req.body.temCartao, false);
    res.json(exercicio1(temDinheiro, temCartao));
});

/**
 * @route ALL /logicos/exercicio2
 * @desc Exercício 2 - Operador OU (||): verifica se tem dinheiro OU cartão
 */
router.all(['/exercicio2', '/exercicio2/:temDinheiro/:temCartao', '/exercicio2/:temDinheiro'], (req, res) => {
    const temDinheiro = parseBool(req.params.temDinheiro || req.query.temDinheiro || req.body.temDinheiro, true);
    const temCartao = parseBool(req.params.temCartao || req.query.temCartao || req.body.temCartao, false);
    res.json(exercicio2(temDinheiro, temCartao));
});

/**
 * @route ALL /logicos/exercicio3
 * @desc Exercício 3 - Operador NÃO (!): inverte o valor de temDinheiro
 */
router.all(['/exercicio3', '/exercicio3/:temDinheiro'], (req, res) => {
    const temDinheiro = parseBool(req.params.temDinheiro || req.query.temDinheiro || req.body.temDinheiro, true);
    res.json(exercicio3(temDinheiro));
});

module.exports = router;

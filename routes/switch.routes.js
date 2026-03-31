const express = require('express');
const router = express.Router();
const { exercicio1 } = require('../06_switch');

/**
 * @route ALL /switch/exercicio1
 * @desc Exercício 1 - Switch: retorna o dia da semana correspondente ao número
 */
router.all(['/exercicio1', '/exercicio1/:dia'], (req, res) => {
    const dia = Number(req.params.dia || req.query.dia || req.body.dia) || 3;
    res.json(exercicio1(dia));
});

module.exports = router;

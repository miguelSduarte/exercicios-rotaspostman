const express = require('express');
const router = express.Router();
const { exercicio1, exercicio2, exercicio3, exercicio4, exercicio5 } = require('../07_lacos');

/**
 * @route ALL /lacos/exercicio1
 * @desc Exercício 1 - While: conta de 1 até o limite
 */
router.all(['/exercicio1', '/exercicio1/:limite'], (req, res) => {
    const limite = Number(req.params.limite || req.query.limite || req.body.limite) || 5;
    res.json(exercicio1(limite));
});

/**
 * @route ALL /lacos/exercicio2
 * @desc Exercício 2 - Do-While: conta de 1 até o limite
 */
router.all(['/exercicio2', '/exercicio2/:limite'], (req, res) => {
    const limite = Number(req.params.limite || req.query.limite || req.body.limite) || 5;
    res.json(exercicio2(limite));
});

/**
 * @route ALL /lacos/exercicio3
 * @desc Exercício 3 - For: conta de 1 até o limite
 */
router.all(['/exercicio3', '/exercicio3/:limite'], (req, res) => {
    const limite = Number(req.params.limite || req.query.limite || req.body.limite) || 5;
    res.json(exercicio3(limite));
});

/**
 * @route ALL /lacos/exercicio4
 * @desc Exercício 4 - forEach: lista as frutas do array
 */
router.all(['/exercicio4', '/exercicio4/:frutas'], (req, res) => {
    let frutasInput = req.params.frutas || req.query.frutas || req.body.frutas;
    
    let frutas;
    if (Array.isArray(frutasInput)) {
        frutas = frutasInput;
    } else if (typeof frutasInput === 'string') {
        frutas = frutasInput.split(',').map(f => f.trim());
    } else {
        frutas = ["Maçã", "Banana", "Laranja"];
    }
    
    res.json(exercicio4(frutas));
});

/**
 * @route ALL /lacos/exercicio5
 * @desc Exercício 5 - map: multiplica os números do array por um fator
 */
router.all(['/exercicio5', '/exercicio5/:numeros/:fator', '/exercicio5/:numeros'], (req, res) => {
    let numerosInput = req.params.numeros || req.query.numeros || req.body.numeros;
    const fator = Number(req.params.fator || req.query.fator || req.body.fator) || 2;

    let numeros;
    if (Array.isArray(numerosInput)) {
        numeros = numerosInput.map(Number);
    } else if (typeof numerosInput === 'string') {
        numeros = numerosInput.split(',').map(Number);
    } else {
        numeros = [1, 2, 3, 4, 5];
    }

    res.json(exercicio5(numeros, fator));
});

module.exports = router;

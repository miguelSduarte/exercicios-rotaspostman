const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Importação das rotas
const variaveisRoutes          = require('./routes/variaveis.routes');
const condicionaisRoutes       = require('./routes/condicionais.routes');
const aritmeticosRoutes        = require('./routes/operadores_aritmeticos.routes');
const relacionaisRoutes        = require('./routes/operadores_relacionais.routes');
const logicosRoutes            = require('./routes/operadores_logicos.routes');
const switchRoutes             = require('./routes/switch.routes');
const lacosRoutes              = require('./routes/lacos.routes');
const vetoresEJsonRoutes       = require('./routes/vetores_e_json.routes');

// Registro das rotas
app.use('/variaveis',  variaveisRoutes);
app.use('/condicionais', condicionaisRoutes);
app.use('/aritmeticos',  aritmeticosRoutes);
app.use('/relacionais',  relacionaisRoutes);
app.use('/logicos',      logicosRoutes);
app.use('/switch',       switchRoutes);
app.use('/lacos',        lacosRoutes);
app.use('/vetores',      vetoresEJsonRoutes);

// Rota raiz com índice de todas as rotas disponíveis
app.get('/', (req, res) => {
    res.json({
        mensagem: "API de Exercícios JavaScript - Atividade 1.2 Refatorada (v2)",
        info: "Todas as rotas (exceto /vetores/produtos) agora aceitam entrada via Params, QueryString ou Body (JSON).",
        compatibilidade: "Ajustado para sintaxe do Express 5 (path-to-regexp v8).",
        exemplos: {
            params: "/aritmeticos/exercicio1/20/10",
            query: "/aritmeticos/exercicio1?n1=20&n2=10",
            body: "POST /aritmeticos/exercicio1 com JSON { \"n1\": 20, \"n2\": 10 }"
        },
        rotas: {
            variaveis: "ALL /variaveis/exercicio1..3",
            condicionais: "ALL /condicionais/exercicio1..4 (opcional: /:valor)",
            aritmeticos: "ALL /aritmeticos/exercicio1..7 (opcional: /:n1/:n2)",
            relacionais: "ALL /relacionais/exercicio1..6 (opcional: /:a/:b)",
            logicos: "ALL /logicos/exercicio1..3 (opcional: /:bool1/:bool2)",
            switch: "ALL /switch/exercicio1 (opcional: /:dia)",
            lacos: "ALL /lacos/exercicio1..5",
            vetores: "ALL /vetores/exercicio1..2"
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

module.exports = app;

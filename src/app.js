const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger/swaggerConfig');
const routes = require('./routes');

const app = express();

// Middlewares globais
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rota de documentação Swagger (pública)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rotas da API
app.use('/', routes);

// Rota padrão para 404
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint não encontrado.' });
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
  console.error('Erro não tratado:', err);
  res.status(500).json({ error: 'Ocorreu um erro interno no servidor.' });
});

module.exports = app;

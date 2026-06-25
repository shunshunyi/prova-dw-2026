const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const usuarioRoutes = require('./usuarioRoutes');
const tarefaRoutes = require('./tarefaRoutes');
const tagRoutes = require('./tagRoutes');

// Rota de login (pública)
router.use('/', authRoutes);

// Rotas protegidas por JWT internamente
router.use('/usuarios', usuarioRoutes);
router.use('/tarefas', tarefaRoutes);
router.use('/tags', tagRoutes);

module.exports = router;

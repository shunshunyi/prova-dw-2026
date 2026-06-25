const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const auth = require('../middleware/auth');

// Aplicar middleware de autenticação em todas as rotas de usuários
router.use(auth);

router.get('/', usuarioController.list);
router.get('/:id', usuarioController.get);
router.post('/', usuarioController.create);
router.put('/:id', usuarioController.update);
router.delete('/:id', usuarioController.delete);

module.exports = router;

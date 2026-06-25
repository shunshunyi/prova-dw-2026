const express = require('express');
const router = express.Router();
const tarefaController = require('../controllers/tarefaController');
const auth = require('../middleware/auth');

// Todas as rotas de tarefas são protegidas por JWT
router.use(auth);

router.get('/', tarefaController.list);
router.get('/:id', tarefaController.get);
router.post('/', tarefaController.create);
router.put('/:id', tarefaController.update);
router.delete('/:id', tarefaController.delete);

// Rotas de relacionamento com Tags (Tabela Pivô)
router.post('/:id/tags', tarefaController.addTag);
router.delete('/:id/tags/:tagId', tarefaController.removeTag);

module.exports = router;

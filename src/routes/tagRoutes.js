const express = require('express');
const router = express.Router();
const tagController = require('../controllers/tagController');
const auth = require('../middleware/auth');

// Todas as rotas de tags são protegidas por JWT
router.use(auth);

router.get('/', tagController.list);
router.get('/:id', tagController.get);
router.post('/', tagController.create);
router.put('/:id', tagController.update);
router.delete('/:id', tagController.delete);

module.exports = router;

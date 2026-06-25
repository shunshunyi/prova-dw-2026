const { Tarefa, Tag, TarefaTags } = require('../models');

exports.list = async (req, res) => {
  try {
    const tarefas = await Tarefa.findAll({
      where: { usuarioId: req.user.id },
      include: [
        {
          model: Tag,
          as: 'tags',
          through: { attributes: [] } // Omitir a tabela pivô no JSON de retorno
        }
      ]
    });
    return res.json(tarefas);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar tarefas.' });
  }
};

exports.get = async (req, res) => {
  try {
    const tarefa = await Tarefa.findOne({
      where: { id: req.params.id, usuarioId: req.user.id },
      include: [
        {
          model: Tag,
          as: 'tags',
          through: { attributes: [] }
        }
      ]
    });
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    return res.json(tarefa);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar tarefa.' });
  }
};

exports.create = async (req, res) => {
  try {
    const { titulo, descricao } = req.body;
    if (!titulo) {
      return res.status(400).json({ error: 'O título da tarefa é obrigatório.' });
    }
    const tarefa = await Tarefa.create({
      titulo,
      descricao,
      usuarioId: req.user.id
    });
    return res.status(201).json(tarefa);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao criar tarefa.' });
  }
};

exports.update = async (req, res) => {
  try {
    const { titulo, descricao, concluida } = req.body;
    const tarefa = await Tarefa.findOne({
      where: { id: req.params.id, usuarioId: req.user.id }
    });

    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }

    if (titulo !== undefined) tarefa.titulo = titulo;
    if (descricao !== undefined) tarefa.descricao = descricao;
    if (concluida !== undefined) tarefa.concluida = concluida;

    await tarefa.save();
    return res.json(tarefa);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao atualizar tarefa.' });
  }
};

exports.delete = async (req, res) => {
  try {
    const tarefa = await Tarefa.findOne({
      where: { id: req.params.id, usuarioId: req.user.id }
    });
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }
    await tarefa.destroy();
    return res.json({ message: 'Tarefa removida com sucesso.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao remover tarefa.' });
  }
};

// --- Relacionamentos (Tabela Pivô) ---

exports.addTag = async (req, res) => {
  try {
    const { id } = req.params; // tarefaId
    const { tagId } = req.body;

    if (!tagId) {
      return res.status(400).json({ error: 'O tagId é obrigatório.' });
    }

    // Verificar se a tarefa pertence ao usuário logado
    const tarefa = await Tarefa.findOne({
      where: { id, usuarioId: req.user.id }
    });
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }

    // Verificar se a tag existe
    const tag = await Tag.findByPk(tagId);
    if (!tag) {
      return res.status(404).json({ error: 'Tag não encontrada.' });
    }

    // Criar relacionamento na tabela pivô
    // O build/findOrCreate evita duplicatas na tabela pivô
    const [associacao, criada] = await TarefaTags.findOrCreate({
      where: { tarefaId: id, tagId }
    });

    if (!criada) {
      return res.status(400).json({ error: 'Esta tag já está associada a esta tarefa.' });
    }

    return res.status(201).json({ message: 'Tag associada com sucesso!', associacao });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao associar tag à tarefa.' });
  }
};

exports.removeTag = async (req, res) => {
  try {
    const { id, tagId } = req.params;

    // Verificar se a tarefa pertence ao usuário logado
    const tarefa = await Tarefa.findOne({
      where: { id, usuarioId: req.user.id }
    });
    if (!tarefa) {
      return res.status(404).json({ error: 'Tarefa não encontrada.' });
    }

    // Remover relacionamento na tabela pivô
    const deletado = await TarefaTags.destroy({
      where: { tarefaId: id, tagId }
    });

    if (!deletado) {
      return res.status(404).json({ error: 'Associação não encontrada.' });
    }

    return res.json({ message: 'Tag desassociada com sucesso!' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao desassociar tag da tarefa.' });
  }
};

const { Tag } = require('../models');

exports.list = async (req, res) => {
  try {
    const tags = await Tag.findAll();
    return res.json(tags);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar tags.' });
  }
};

exports.get = async (req, res) => {
  try {
    const tag = await Tag.findByPk(req.params.id);
    if (!tag) {
      return res.status(404).json({ error: 'Tag não encontrada.' });
    }
    return res.json(tag);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao buscar tag.' });
  }
};

exports.create = async (req, res) => {
  try {
    const { nome, cor } = req.body;
    if (!nome) {
      return res.status(400).json({ error: 'O nome da tag é obrigatório.' });
    }
    const tag = await Tag.create({ nome, cor });
    return res.status(201).json(tag);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Esta tag já existe.' });
    }
    if (error.errors && error.errors[0]) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error(error);
    return res.status(500).json({ error: 'Erro ao criar tag.' });
  }
};

exports.update = async (req, res) => {
  try {
    const { nome, cor } = req.body;
    const tag = await Tag.findByPk(req.params.id);
    if (!tag) {
      return res.status(404).json({ error: 'Tag não encontrada.' });
    }

    if (nome !== undefined) tag.nome = nome;
    if (cor !== undefined) tag.cor = cor;

    await tag.save();
    return res.json(tag);
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Esta tag já existe.' });
    }
    if (error.errors && error.errors[0]) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error(error);
    return res.status(500).json({ error: 'Erro ao atualizar tag.' });
  }
};

exports.delete = async (req, res) => {
  try {
    const tag = await Tag.findByPk(req.params.id);
    if (!tag) {
      return res.status(404).json({ error: 'Tag não encontrada.' });
    }
    await tag.destroy();
    return res.json({ message: 'Tag removida com sucesso.' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Erro ao remover tag.' });
  }
};

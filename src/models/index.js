const sequelize = require('../config/database');
const Usuario = require('./Usuario');
const Tarefa = require('./Tarefa');
const Tag = require('./Tag');
const TarefaTags = require('./TarefaTags');

// Associations

// Usuario <-> Tarefa (1:N)
Usuario.hasMany(Tarefa, {
  foreignKey: 'usuarioId',
  as: 'tarefas'
});
Tarefa.belongsTo(Usuario, {
  foreignKey: 'usuarioId',
  as: 'usuario'
});

// Tarefa <-> Tag (N:N via TarefaTags)
Tarefa.belongsToMany(Tag, {
  through: TarefaTags,
  foreignKey: 'tarefaId',
  as: 'tags'
});
Tag.belongsToMany(Tarefa, {
  through: TarefaTags,
  foreignKey: 'tagId',
  as: 'tarefas'
});

// Expose the relation from pivot to main entities as well (if needed, but not strictly required unless queries target it)
TarefaTags.belongsTo(Tarefa, { foreignKey: 'tarefaId' });
TarefaTags.belongsTo(Tag, { foreignKey: 'tagId' });
Tarefa.hasMany(TarefaTags, { foreignKey: 'tarefaId' });
Tag.hasMany(TarefaTags, { foreignKey: 'tagId' });

module.exports = {
  sequelize,
  Usuario,
  Tarefa,
  Tag,
  TarefaTags
};

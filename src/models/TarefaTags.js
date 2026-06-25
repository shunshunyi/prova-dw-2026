const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class TarefaTags extends Model {}

TarefaTags.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tarefaId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'tarefas',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  },
  tagId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'tags',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  }
}, {
  sequelize,
  modelName: 'TarefaTags',
  tableName: 'tarefa_tags',
  indexes: [
    {
      unique: true,
      fields: ['tarefa_id', 'tag_id']
    }
  ]
});

module.exports = TarefaTags;

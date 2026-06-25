const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Tarefa extends Model {}

Tarefa.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  titulo: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'O título da tarefa não pode estar vazio.'
      }
    }
  },
  descricao: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  concluida: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  usuarioId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'usuarios',
      key: 'id'
    },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE'
  }
}, {
  sequelize,
  modelName: 'Tarefa',
  tableName: 'tarefas'
});

module.exports = Tarefa;

const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/database');

class Tag extends Model {}

Tag.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      msg: 'Esta tag já existe.'
    },
    validate: {
      notEmpty: {
        msg: 'O nome da tag não pode estar vazio.'
      }
    }
  },
  cor: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: '#cccccc',
    validate: {
      isHexColor(value) {
        if (!/^#([0-9a-f]{3}){1,2}$/i.test(value)) {
          throw new Error('A cor deve ser um código hexadecimal válido (ex: #FFFFFF).');
        }
      }
    }
  }
}, {
  sequelize,
  modelName: 'Tag',
  tableName: 'tags'
});

module.exports = Tag;

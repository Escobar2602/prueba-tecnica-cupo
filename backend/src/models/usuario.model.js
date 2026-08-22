const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  cod: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  usuario: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
  },
  clave: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  razon_social: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },
}, {
  tableName: 'usuarios',
  timestamps: false,
});

module.exports = Usuario;
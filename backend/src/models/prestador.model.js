const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Prestador = sequelize.define('Prestador', {
  cod_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
  },
}, {
  tableName: 'prestadores',
  timestamps: false,
});

module.exports = Prestador;
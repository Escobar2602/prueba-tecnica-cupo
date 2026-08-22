const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Solicitante = sequelize.define('Solicitante', {
  cod_usuario: {
    type: DataTypes.INTEGER,
    primaryKey: true,
  },
}, {
  tableName: 'solicitantes',
  timestamps: false,
});

module.exports = Solicitante;
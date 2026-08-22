const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SolicitantePrestador = sequelize.define('SolicitantePrestador', {
  cod_usuario_solicitante: {
    type: DataTypes.INTEGER,
    primaryKey: true,
  },
  cod_usuario_prestador: {
    type: DataTypes.INTEGER,
    primaryKey: true,
  },
}, {
  tableName: 'solicitantes_prestadores',
  timestamps: false,
});

module.exports = SolicitantePrestador;
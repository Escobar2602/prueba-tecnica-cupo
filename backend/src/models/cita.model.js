const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cita = sequelize.define('Cita', {
  cod: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  descripcion: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  cupos_totales: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  cupos_disponibles: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  cod_usuario_prestador: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  fecha: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
}, {
  tableName: 'citas',
  timestamps: false,
});

module.exports = Cita;
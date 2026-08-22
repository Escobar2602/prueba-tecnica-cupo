const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cupo = sequelize.define('Cupo', {
  cod: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  cod_cita: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  cod_usuario_solicitante: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
}, {
  tableName: 'cupos',
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ['cod_cita', 'cod_usuario_solicitante'], // evitaR doble cupo en la misma cita
    },
  ],
});

module.exports = Cupo;
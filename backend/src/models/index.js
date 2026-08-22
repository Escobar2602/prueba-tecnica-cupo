const sequelize = require('../config/database');

const Usuario = require('./usuario.model');
const Rol = require('./rol.model');
const UsuarioRol = require('./usuarioRol.model');
const Prestador = require('./prestador.model');
const Solicitante = require('./solicitante.model');
const Cita = require('./cita.model');
const SolicitantePrestador = require('./solicitantePrestador.model');
const Cupo = require('./cupo.model');

// USUARIOS <-> ROLES (muchos a muchos)
Usuario.belongsToMany(Rol, { through: UsuarioRol, foreignKey: 'cod_usuario', otherKey: 'cod_rol' });
Rol.belongsToMany(Usuario, { through: UsuarioRol, foreignKey: 'cod_rol', otherKey: 'cod_usuario' });

//USUARIO <-> PRESTADOR (uno a uno)
Usuario.hasOne(Prestador, { foreignKey: 'cod_usuario' });
Prestador.belongsTo(Usuario, { foreignKey: 'cod_usuario' });

// USUARIO <-> SOLICITANTE (uno a uno)
Usuario.hasOne(Solicitante, { foreignKey: 'cod_usuario' });
Solicitante.belongsTo(Usuario, { foreignKey: 'cod_usuario' });

// PRESTADOR -> CITAS (uno a muchos)
Prestador.hasMany(Cita, { foreignKey: 'cod_usuario_prestador' });
Cita.belongsTo(Prestador, { foreignKey: 'cod_usuario_prestador' });

// SOLICITANTES <-> PRESTADORES (suscripciones, muchos a muchos)
Solicitante.belongsToMany(Prestador, {
  through: SolicitantePrestador,
  foreignKey: 'cod_usuario_solicitante',
  otherKey: 'cod_usuario_prestador',
  as: 'prestadoresSuscritos',
});
Prestador.belongsToMany(Solicitante, {
  through: SolicitantePrestador,
  foreignKey: 'cod_usuario_prestador',
  otherKey: 'cod_usuario_solicitante',
  as: 'solicitantesSuscritos',
});

// CITA -> CUPOS (uno a muchos)
Cita.hasMany(Cupo, { foreignKey: 'cod_cita', onDelete: 'CASCADE', hooks: true });
Cupo.belongsTo(Cita, { foreignKey: 'cod_cita' });

// SOLICITANTE -> CUPOS (uno a muchos)
Solicitante.hasMany(Cupo, { foreignKey: 'cod_usuario_solicitante' });
Cupo.belongsTo(Solicitante, { foreignKey: 'cod_usuario_solicitante' });

module.exports = {
  sequelize,
  Usuario,
  Rol,
  UsuarioRol,
  Prestador,
  Solicitante,
  Cita,
  SolicitantePrestador,
  Cupo,
};
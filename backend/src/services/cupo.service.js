const { sequelize, Cita, Cupo, SolicitantePrestador } = require('../models');

async function asignarCupo(cod_cita, cod_usuario_solicitante) {
  return sequelize.transaction(async (t) => {
    // Bloquea la fila de la cita para evitar condiciones de carrera
    const cita = await Cita.findByPk(cod_cita, {
      transaction: t,
      lock: t.LOCK.UPDATE,
    });

    if (!cita) {
      const error = new Error('La cita no existe');
      error.status = 404;
      throw error;
    }

    const suscrito = await SolicitantePrestador.findOne({
      where: {
        cod_usuario_solicitante,
        cod_usuario_prestador: cita.cod_usuario_prestador,
      },
      transaction: t,
    });

    if (!suscrito) {
      const error = new Error('Debes estar suscrito al prestador de esta cita');
      error.status = 403;
      throw error;
    }

    const yaTieneCupo = await Cupo.findOne({
      where: { cod_cita, cod_usuario_solicitante },
      transaction: t,
    });

    if (yaTieneCupo) {
      const error = new Error('Ya tienes un cupo asignado en esta cita');
      error.status = 409;
      throw error;
    }

    if (cita.cupos_disponibles <= 0) {
      const error = new Error('No hay cupos disponibles en esta cita');
      error.status = 409;
      throw error;
    }

    const cupo = await Cupo.create(
      { cod_cita, cod_usuario_solicitante },
      { transaction: t }
    );

    cita.cupos_disponibles -= 1;
    await cita.save({ transaction: t });

    return cupo;
  });
}

module.exports = { asignarCupo };
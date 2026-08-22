const { asignarCupo: asignarCupoService } = require('../services/cupo.service');
const { Cupo, Cita } = require('../models');

async function asignarCupo(req, res) {
  try {
    const { cod_cita } = req.body;
    const cod_usuario_solicitante = req.usuario.cod;

    if (!cod_cita) {
      return res.status(400).json({ error: 'cod_cita es obligatorio' });
    }

    const cupo = await asignarCupoService(cod_cita, cod_usuario_solicitante);

    res.status(201).json({ mensaje: 'Cupo asignado correctamente', cupo });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).json({ error: error.message || 'Error al asignar cupo' });
  }
}

// Consultar cupos de una cita (rol prestador, dueño de la cita)
async function consultarCuposPorCita(req, res) {
  try {
    const { cod_cita } = req.params;
    const cod_usuario = req.usuario.cod;

    const cita = await Cita.findByPk(cod_cita);
    if (!cita) {
      return res.status(404).json({ error: 'La cita no existe' });
    }

    if (cita.cod_usuario_prestador !== cod_usuario) {
      return res.status(403).json({ error: 'No eres el prestador dueño de esta cita' });
    }

    const cupos = await Cupo.findAll({ where: { cod_cita } });
    res.json(cupos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al consultar cupos' });
  }
}

// Consultar mis cupos (rol solicitante)
async function misCupos(req, res) {
  try {
    const cod_usuario_solicitante = req.usuario.cod;
    const cupos = await Cupo.findAll({ where: { cod_usuario_solicitante } });
    res.json(cupos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al consultar tus cupos' });
  }
}

module.exports = { asignarCupo, consultarCuposPorCita, misCupos };
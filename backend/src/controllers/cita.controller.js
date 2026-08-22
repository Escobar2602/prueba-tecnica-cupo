  const { Cita, SolicitantePrestador } = require('../models');

  function esMismoDia(fechaCita) {
    const hoy = new Date();
    const hoyStr = hoy.toISOString().split('T')[0];
    return fechaCita === hoyStr;
  }

  async function crearCita(req, res) {
    try {
      const { descripcion, cupos_totales, fecha } = req.body;
      const cod_usuario_prestador = req.usuario.cod;

      if (!descripcion || !cupos_totales || !fecha) {
        return res.status(400).json({ error: 'descripcion, cupos_totales y fecha son obligatorios' });
      }

      if (cupos_totales <= 0) {
        return res.status(400).json({ error: 'cupos_totales debe ser mayor a 0' });
      }

      if (esMismoDia(fecha)) {
        return res.status(400).json({ error: 'La fecha de la cita no puede ser del mismo día' });
      }

      const hoyStr = new Date().toISOString().split('T')[0];
      if (fecha < hoyStr) {
        return res.status(400).json({ error: 'La fecha de la cita no puede ser en el pasado' });
      }

      const nuevaCita = await Cita.create({
        descripcion,
        cupos_totales,
        cupos_disponibles: cupos_totales,
        cod_usuario_prestador,
        fecha,
      });

      res.status(201).json({ mensaje: 'Cita creada correctamente', cita: nuevaCita });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al crear la cita' });
    }
  }

  // Todas las citas (uso general/admin)
  async function listarCitas(req, res) {
    try {
      const citas = await Cita.findAll();
      res.json(citas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al listar citas' });
    }
  }

  // Citas creadas por el prestador logueado
  async function misCitas(req, res) {
    try {
      const cod_usuario_prestador = req.usuario.cod;
      const citas = await Cita.findAll({ where: { cod_usuario_prestador } });
      res.json(citas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al listar tus citas' });
    }
  }

  // Citas disponibles para el solicitante: solo de prestadores a los que está suscrito
  async function citasDisponibles(req, res) {
    try {
      const cod_usuario_solicitante = req.usuario.cod;

      const suscripciones = await SolicitantePrestador.findAll({
        where: { cod_usuario_solicitante },
      });

      const codsPrestadores = suscripciones.map((s) => s.cod_usuario_prestador);

      if (codsPrestadores.length === 0) {
        return res.json([]);
      }

      const { Op } = require('sequelize');
      const citas = await Cita.findAll({
        where: { cod_usuario_prestador: { [Op.in]: codsPrestadores } },
      });

      res.json(citas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Error al listar citas disponibles' });
    }
  }

  async function eliminarCita(req, res) {
  try {
    const { cod } = req.params;
    const cod_usuario_prestador = req.usuario.cod;

    const cita = await Cita.findByPk(cod);

    if (!cita) {
      return res.status(404).json({ error: 'La cita no existe' });
    }

    if (cita.cod_usuario_prestador !== cod_usuario_prestador) {
      return res.status(403).json({ error: 'No eres el dueño de esta cita' });
    }

    await cita.destroy();

    res.json({ mensaje: 'Cita eliminada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar la cita' });
  }
}
module.exports = { crearCita, listarCitas, misCitas, citasDisponibles, eliminarCita };
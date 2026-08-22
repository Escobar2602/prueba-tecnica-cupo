const { SolicitantePrestador, Prestador } = require('../models');

async function suscribirse(req, res) {
  try {
    const { cod_usuario_prestador } = req.body;
    const cod_usuario_solicitante = req.usuario.cod;

    if (!cod_usuario_prestador) {
      return res.status(400).json({ error: 'cod_usuario_prestador es obligatorio' });
    }

    const prestadorExiste = await Prestador.findOne({ where: { cod_usuario: cod_usuario_prestador } });
    if (!prestadorExiste) {
      return res.status(404).json({ error: 'El prestador indicado no existe' });
    }

    const yaSuscrito = await SolicitantePrestador.findOne({
      where: { cod_usuario_solicitante, cod_usuario_prestador },
    });

    if (yaSuscrito) {
      return res.status(409).json({ error: 'Ya estás suscrito a este prestador' });
    }

    await SolicitantePrestador.create({ cod_usuario_solicitante, cod_usuario_prestador });

    res.status(201).json({ mensaje: 'Suscripción exitosa' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al suscribirse' });
  }
}

async function listarPrestadoresSuscritos(req, res) {
  try {
    const cod_usuario_solicitante = req.usuario.cod;
    const suscripciones = await SolicitantePrestador.findAll({
      where: { cod_usuario_solicitante },
    });
    res.json(suscripciones);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al listar suscripciones' });
  }
}

module.exports = { suscribirse, listarPrestadoresSuscritos };
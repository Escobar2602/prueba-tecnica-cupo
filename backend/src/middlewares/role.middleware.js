const { Prestador, Solicitante } = require('../models');

function esPrestador(req, res, next) {
  Prestador.findOne({ where: { cod_usuario: req.usuario.cod } })
    .then((prestador) => {
      if (!prestador) {
        return res.status(403).json({ error: 'No tienes perfil de prestador' });
      }
      next();
    })
    .catch((error) => {
      console.error(error);
      res.status(500).json({ error: 'Error al verificar rol' });
    });
}

function esSolicitante(req, res, next) {
  Solicitante.findOne({ where: { cod_usuario: req.usuario.cod } })
    .then((solicitante) => {
      if (!solicitante) {
        return res.status(403).json({ error: 'No tienes perfil de solicitante' });
      }
      next();
    })
    .catch((error) => {
      console.error(error);
      res.status(500).json({ error: 'Error al verificar rol' });
    });
}

module.exports = { esPrestador, esSolicitante };    
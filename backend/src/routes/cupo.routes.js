const express = require('express');
const router = express.Router();
const verificarAuth = require('../middlewares/auth.middleware');
const { esPrestador, esSolicitante } = require('../middlewares/role.middleware');
const { asignarCupo, consultarCuposPorCita, misCupos } = require('../controllers/cupo.controller');

router.post('/', verificarAuth, esSolicitante, asignarCupo);
router.get('/cita/:cod_cita', verificarAuth, esPrestador, consultarCuposPorCita);
router.get('/mios', verificarAuth, esSolicitante, misCupos);

module.exports = router;
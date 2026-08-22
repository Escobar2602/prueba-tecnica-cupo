const express = require('express');
const router = express.Router();
const verificarAuth = require('../middlewares/auth.middleware');
const { esPrestador, esSolicitante } = require('../middlewares/role.middleware');
const { crearCita, listarCitas, misCitas, citasDisponibles, eliminarCita } = require('../controllers/cita.controller');

router.post('/', verificarAuth, esPrestador, crearCita);
router.get('/', verificarAuth, listarCitas);
router.get('/mias', verificarAuth, esPrestador, misCitas);
router.get('/disponibles', verificarAuth, esSolicitante, citasDisponibles);
router.delete('/:cod', verificarAuth, esPrestador, eliminarCita);

module.exports = router;
const express = require('express');
const router = express.Router();
const verificarAuth = require('../middlewares/auth.middleware');
const { esSolicitante } = require('../middlewares/role.middleware');
const { suscribirse, listarPrestadoresSuscritos } = require('../controllers/suscripcion.controller');

router.post('/', verificarAuth, esSolicitante, suscribirse);
router.get('/', verificarAuth, esSolicitante, listarPrestadoresSuscritos);

module.exports = router;
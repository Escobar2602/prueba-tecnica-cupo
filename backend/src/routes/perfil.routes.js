const express = require('express');
const router = express.Router();
const verificarAuth = require('../middlewares/auth.middleware');
const { asignarPerfil } = require('../controllers/perfil.controller');

router.post('/asignar', verificarAuth, asignarPerfil);

module.exports = router;
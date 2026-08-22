const express = require('express');
const router = express.Router();
const verificarAuth = require('../middlewares/auth.middleware');
const { registrar, login, obtenerPerfil } = require('../controllers/auth.controller');

router.post('/registrar', registrar);
router.post('/login', login);
router.get('/me', verificarAuth, obtenerPerfil);

module.exports = router;
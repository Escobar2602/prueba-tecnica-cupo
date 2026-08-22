const { Usuario, Prestador, Solicitante } = require('../models');
const { hashPassword, compararPassword } = require('../utils/password');
const { generarToken } = require('../utils/jwt');

async function registrar(req, res) {
  try {
    const { usuario, clave, razon_social } = req.body;

    if (!usuario || !clave) {
      return res.status(400).json({ error: 'usuario y clave son obligatorios' });
    }

    const existe = await Usuario.findOne({ where: { usuario } });
    if (existe) {
      return res.status(409).json({ error: 'El usuario ya existe' });
    }

    const claveHasheada = await hashPassword(clave);

    const nuevoUsuario = await Usuario.create({
      usuario,
      clave: claveHasheada,
      razon_social: razon_social || null,
    });

    res.status(201).json({
      mensaje: 'Usuario registrado correctamente',
      usuario: { cod: nuevoUsuario.cod, usuario: nuevoUsuario.usuario },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
}

async function login(req, res) {
  try {
    const { usuario, clave } = req.body;

    if (!usuario || !clave) {
      return res.status(400).json({ error: 'usuario y clave son obligatorios' });
    }

    const usuarioEncontrado = await Usuario.findOne({ where: { usuario } });
    if (!usuarioEncontrado) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const claveValida = await compararPassword(clave, usuarioEncontrado.clave);
    if (!claveValida) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = generarToken({
      cod: usuarioEncontrado.cod,
      usuario: usuarioEncontrado.usuario,
    });

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: { cod: usuarioEncontrado.cod, usuario: usuarioEncontrado.usuario },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
}

async function obtenerPerfil(req, res) {
  try {
    const cod_usuario = req.usuario.cod;

    const [esPrestador, esSolicitante] = await Promise.all([
      Prestador.findOne({ where: { cod_usuario } }),
      Solicitante.findOne({ where: { cod_usuario } }),
    ]);

    const roles = [];
    if (esPrestador) roles.push('prestador');
    if (esSolicitante) roles.push('solicitante');

    res.json({
      cod: req.usuario.cod,
      usuario: req.usuario.usuario,
      roles,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el perfil' });
  }
}

module.exports = { registrar, login, obtenerPerfil };
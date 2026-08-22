const { Rol, UsuarioRol, Prestador, Solicitante } = require('../models');

async function asignarPerfil(req, res) {
  try {
    const { perfil } = req.body; // 'prestador' o 'solicitante'
    const cod_usuario = req.usuario.cod;

    if (!['prestador', 'solicitante'].includes(perfil)) {
      return res.status(400).json({ error: "perfil debe ser 'prestador' o 'solicitante'" });
    }

    // Buscar o crear el rol correspondiente
    const [rol] = await Rol.findOrCreate({
      where: { descripcion: perfil },
      defaults: { descripcion: perfil },
    });

    // Asociar el rol al usuario (si no lo tiene ya)
    const yaTieneRol = await UsuarioRol.findOne({
      where: { cod_usuario, cod_rol: rol.cod },
    });

    if (!yaTieneRol) {
      await UsuarioRol.create({ cod_usuario, cod_rol: rol.cod });
    }

    // Crear el registro en prestadores o solicitantes
    if (perfil === 'prestador') {
      await Prestador.findOrCreate({ where: { cod_usuario } });
    } else {
      await Solicitante.findOrCreate({ where: { cod_usuario } });
    }

    res.json({ mensaje: `Perfil de ${perfil} asignado correctamente` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al asignar perfil' });
  }
}

module.exports = { asignarPerfil };
const bcrypt = require('bcryptjs');

async function hashPassword(clave) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(clave, salt);
}

async function compararPassword(clave, hash) {
  return bcrypt.compare(clave, hash);
}

module.exports = { hashPassword, compararPassword };
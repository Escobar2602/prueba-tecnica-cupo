const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const perfilRoutes = require('./routes/perfil.routes');
const citaRoutes = require('./routes/cita.routes');
const suscripcionRoutes = require('./routes/suscripcion.routes');
const cupoRoutes = require('./routes/cupo.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API funcionando' });
});

app.use('/api/auth', authRoutes);
app.use('/api/perfil', perfilRoutes);
app.use('/api/citas', citaRoutes);
app.use('/api/suscripciones', suscripcionRoutes);
app.use('/api/cupos', cupoRoutes);

module.exports = app;
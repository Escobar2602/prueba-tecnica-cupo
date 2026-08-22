import api from './api'

export function asignarCupo(cod_cita) {
  return api.post('/cupos', { cod_cita })
}

export function cuposPorCita(cod_cita) {
  return api.get(`/cupos/cita/${cod_cita}`)
}

export function misCupos() {
  return api.get('/cupos/mios')
}
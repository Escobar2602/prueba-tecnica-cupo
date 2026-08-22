import api from './api'

export function crearCita(payload) {
  return api.post('/citas', payload)
}

export function misCitas() {
  return api.get('/citas/mias')
}

export function citasDisponibles() {
  return api.get('/citas/disponibles')
}

export function eliminarCita(cod) {
  return api.delete(`/citas/${cod}`)
}
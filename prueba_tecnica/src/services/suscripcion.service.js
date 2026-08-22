import api from './api'

export function suscribirse(cod_usuario_prestador) {
  return api.post('/suscripciones', { cod_usuario_prestador })
}

export function misSuscripciones() {
  return api.get('/suscripciones')
}
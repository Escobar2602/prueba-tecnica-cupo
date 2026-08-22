import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('token') || null)
  const usuario = ref(JSON.parse(localStorage.getItem('usuario') || 'null'))
  const roles = ref(JSON.parse(localStorage.getItem('roles') || '[]'))

  const estaAutenticado = computed(() => !!token.value)
  const esPrestador = computed(() => roles.value.includes('prestador'))
  const esSolicitante = computed(() => roles.value.includes('solicitante'))

  function guardarSesion({ tokenNuevo, usuarioNuevo }) {
    token.value = tokenNuevo
    usuario.value = usuarioNuevo
    localStorage.setItem('token', tokenNuevo)
    localStorage.setItem('usuario', JSON.stringify(usuarioNuevo))
  }

  function actualizarRoles(rolesNuevos) {
    roles.value = rolesNuevos
    localStorage.setItem('roles', JSON.stringify(rolesNuevos))
  }

  async function sincronizarPerfil() {
    const { data } = await api.get('/auth/me')
    actualizarRoles(data.roles)
    return data.roles
  }

  async function login(usuarioForm, clave) {
    const { data } = await api.post('/auth/login', { usuario: usuarioForm, clave })
    guardarSesion({ tokenNuevo: data.token, usuarioNuevo: data.usuario })
    await sincronizarPerfil()
    return data
  }

  async function registrar(usuarioForm, clave, razon_social) {
    const { data } = await api.post('/auth/registrar', { usuario: usuarioForm, clave, razon_social })
    return data
  }

  async function asignarPerfil(perfil) {
    await api.post('/perfil/asignar', { perfil })
    await sincronizarPerfil()
  }

  function cerrarSesion() {
    token.value = null
    usuario.value = null
    roles.value = []
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    localStorage.removeItem('roles')
  }

  return {
    token, usuario, roles,
    estaAutenticado, esPrestador, esSolicitante,
    login, registrar, asignarPerfil, cerrarSesion, guardarSesion, actualizarRoles, sincronizarPerfil,
  }
})
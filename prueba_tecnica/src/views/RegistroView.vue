<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import BaseInput from '@/components/interfaz/BaseInput.vue'
import BaseButton from '@/components/interfaz/BaseButton.vue'
import TicketCard from '@/components/interfaz/TicketCard.vue'

const router = useRouter()
const auth = useAuthStore()

const usuario = ref('')
const clave = ref('')
const razonSocial = ref('')
const cargando = ref(false)
const error = ref('')
const exito = ref(false)
const codigoNuevo = ref(null)

async function enviar() {
    error.value = ''
    cargando.value = true
    try {
        const data = await auth.registrar(usuario.value, clave.value, razonSocial.value)
        codigoNuevo.value = data.usuario.cod
        exito.value = true
    } catch (e) {
        error.value = e.response?.data?.error || 'No se pudo completar el registro'
    } finally {
        cargando.value = false
    }
}

</script>

<template>
    <div class="min-h-screen flex items-center justify-center px-4">
        <div class="w-full max-w-md">

            <div class="mb-8 text-center">
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-amber">Nuevo pasajero</p>
                <h1 class="font-display text-4xl font-bold text-paper mt-2">Cupo</h1>
                <p class="font-body text-paper-dim mt-1 text-sm">Crea tu cuenta</p>
            </div>

            <TicketCard eyebrow="Registro">
                <template #header>
                    <h2 class="font-display text-2xl font-semibold text-paper mt-1">Únete a la plataforma</h2>
                </template>

                <form v-if="!exito" @submit.prevent="enviar" class="space-y-5">
                    <BaseInput v-model="usuario" label="Usuario" placeholder="tu_usuario" />
                    <BaseInput v-model="clave" label="Contraseña" type="password" placeholder="••••••••" />
                    <BaseInput v-model="razonSocial" label="Razón social (opcional)" placeholder="Mi empresa S.A.S" />

                    <p v-if="error" class="font-mono text-sm text-coral">{{ error }}</p>

                    <BaseButton type="submit" :loading="cargando">Crear cuenta</BaseButton>
                </form>

                <div v-else class="text-center">
                    <p class="font-mono text-teal">Cuenta creada correctamente</p>
                    <p class="font-body text-paper-dim text-sm mt-4">Tu código de usuario es:</p>
                    <p class="font-mono text-5xl font-bold text-amber mt-2">{{ codigoNuevo }}</p>
                    <p class="font-body text-paper-dim text-xs mt-3">
                        Guárdalo — lo vas a necesitar para que otros se suscriban a ti si eres prestador.
                    </p>
                    <BaseButton class="mt-6" @click="router.push({ name: 'login' })">
                        Ir a iniciar sesión
                    </BaseButton>
                </div>

                <p v-if="!exito" class="mt-6 text-center font-body text-sm text-paper-dim">
                    ¿Ya tienes cuenta?
                    <RouterLink :to="{ name: 'login' }" class="text-amber hover:underline">
                        Inicia sesión
                    </RouterLink>
                </p>
            </TicketCard>

        </div>
    </div>
</template>
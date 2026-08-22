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
const cargando = ref(false)
const error = ref('')

async function enviar() {
    error.value = ''
    cargando.value = true
    try {
        await auth.login(usuario.value, clave.value)
        if (auth.roles.length === 0) {
            router.push({ name: 'perfil' })
        } else {
            router.push({ name: 'dashboard' })
        }
    } catch (e) {
        error.value = e.response?.data?.error || 'No se pudo iniciar sesión'
    } finally {
        cargando.value = false
    }
}
</script>

<template>
    <div class="min-h-screen flex items-center justify-center px-4">
        <div class="w-full max-w-md">

            <div class="mb-8 text-center">
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-amber">Panel de acceso</p>
                <h1 class="font-display text-4xl font-bold text-paper mt-2">Cupo</h1>
                <p class="font-body text-paper-dim mt-1 text-sm">Gestión de citas y cupos</p>
            </div>

            <TicketCard eyebrow="Iniciar sesión">
                <template #header>
                    <h2 class="font-display text-2xl font-semibold text-paper mt-1">Bienvenido de vuelta</h2>
                </template>

                <form @submit.prevent="enviar" class="space-y-5">
                    <BaseInput v-model="usuario" label="Usuario" placeholder="tu_usuario" />
                    <BaseInput v-model="clave" label="Contraseña" type="password" placeholder="••••••••" />

                    <p v-if="error" class="font-mono text-sm text-coral">{{ error }}</p>

                    <BaseButton type="submit" :loading="cargando">Ingresar</BaseButton>
                </form>

                <p class="mt-6 text-center font-body text-sm text-paper-dim">
                    ¿No tienes cuenta?
                    <RouterLink :to="{ name: 'registro' }" class="text-amber hover:underline">
                        Regístrate
                    </RouterLink>
                </p>
            </TicketCard>

        </div>
    </div>
</template>
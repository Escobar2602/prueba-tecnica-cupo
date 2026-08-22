<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import BaseButton from '@/components/interfaz/BaseButton.vue'

const router = useRouter()
const auth = useAuthStore()

const cargando = ref(null) 
const error = ref('')

async function elegir(perfil) {
    error.value = ''
    cargando.value = perfil
    try {
        await auth.asignarPerfil(perfil)
        router.push({ name: 'dashboard' })
    } catch (e) {
        error.value = e.response?.data?.error || 'No se pudo asignar el perfil'
    } finally {
        cargando.value = null
    }
}
</script>

<template>
    <div class="min-h-screen flex items-center justify-center px-4">
        <div class="w-full max-w-2xl">

            <div class="mb-10 text-center">
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-amber">Un paso más</p>
                <h1 class="font-display text-3xl md:text-4xl font-bold text-paper mt-2">
                    ¿Cómo quieres usar Cupo?
                </h1>
                <p class="font-body text-paper-dim mt-2 text-sm">
                    Puedes elegir ambos perfiles si lo necesitas, uno a la vez.
                </p>
            </div>

            <p v-if="error" class="mb-4 text-center font-mono text-sm text-coral">{{ error }}</p>

            <div class="grid gap-6 md:grid-cols-2">

                <div class="rounded-2xl border border-white/5 bg-surface p-8 flex flex-col">
                    <p class="font-mono text-xs uppercase tracking-widest text-teal">Rol</p>
                    <h2 class="font-display text-2xl font-semibold text-paper mt-1">Prestador</h2>
                    <p class="font-body text-paper-dim text-sm mt-3 flex-1">
                        Crea citas con cupos limitados para que tus clientes las reserven.
                    </p>
                    <BaseButton variant="ghost" :loading="cargando === 'prestador'" @click="elegir('prestador')"
                        class="mt-6">
                        Ser prestador
                    </BaseButton>
                </div>

                <div class="rounded-2xl border border-white/5 bg-surface p-8 flex flex-col">
                    <p class="font-mono text-xs uppercase tracking-widest text-amber">Rol</p>
                    <h2 class="font-display text-2xl font-semibold text-paper mt-1">Solicitante</h2>
                    <p class="font-body text-paper-dim text-sm mt-3 flex-1">
                        Suscríbete a prestadores y reserva tu cupo en sus citas disponibles.
                    </p>
                    <BaseButton variant="ghost" :loading="cargando === 'solicitante'" @click="elegir('solicitante')"
                        class="mt-6">
                        Ser solicitante
                    </BaseButton>
                </div>

            </div>

            <p class="mt-8 text-center">
                <RouterLink :to="{ name: 'dashboard' }" class="font-body text-sm text-paper-dim hover:text-amber">
                    Continuar sin elegir ahora →
                </RouterLink>
            </p>

        </div>
    </div>
</template>
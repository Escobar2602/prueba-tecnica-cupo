<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import PanelPrestador from '@/components/dashboard/PanelPrestador.vue'
import PanelSolicitante from '@/components/dashboard/PanelSolicitante.vue'

const router = useRouter()
const auth = useAuthStore()

const tabsDisponibles = computed(() => {
    const tabs = []
    if (auth.esPrestador) tabs.push('prestador')
    if (auth.esSolicitante) tabs.push('solicitante')
    return tabs
})

const tabActiva = ref(tabsDisponibles.value[0] || null)

function cerrarSesion() {
    auth.cerrarSesion()
    router.push({ name: 'login' })
}
</script>

<template>
    <div class="min-h-screen">

        <header class="border-b border-white/5 px-6 py-5 flex items-center justify-between">
            <div>
                <p class="font-mono text-xs uppercase tracking-[0.3em] text-amber">Cupo</p>
                <p class="font-display text-lg text-paper mt-1">
                    Hola, <span class="text-amber">{{ auth.usuario?.usuario }}</span>
                </p>
            </div>
            <button @click="cerrarSesion"
                class="font-mono text-xs uppercase tracking-widest text-paper-dim hover:text-coral transition">
                Cerrar sesión
            </button>
        </header>

        <div v-if="tabsDisponibles.length === 0"
            class="flex flex-col items-center justify-center py-24 px-4 text-center">
            <p class="font-display text-2xl text-paper">Aún no tienes un perfil activo</p>
            <p class="font-body text-paper-dim mt-2 max-w-md">
                Elige si quieres operar como prestador, solicitante, o ambos.
            </p>
            <RouterLink :to="{ name: 'perfil' }"
                class="mt-6 rounded-lg bg-amber px-6 py-3 font-display font-semibold text-ink hover:brightness-110">
                Elegir perfil
            </RouterLink>
        </div>

        <template v-else>
            <nav class="px-6 pt-6">
                <div class="inline-flex rounded-lg border border-white/10 bg-surface p-1">
                    <button v-if="tabsDisponibles.includes('prestador')" @click="tabActiva = 'prestador'"
                        class="rounded-md px-5 py-2 font-display text-sm font-semibold uppercase tracking-wide transition"
                        :class="tabActiva === 'prestador' ? 'bg-amber text-ink' : 'text-paper-dim hover:text-paper'">
                        Prestador
                    </button>
                    <button v-if="tabsDisponibles.includes('solicitante')" @click="tabActiva = 'solicitante'"
                        class="rounded-md px-5 py-2 font-display text-sm font-semibold uppercase tracking-wide transition"
                        :class="tabActiva === 'solicitante' ? 'bg-amber text-ink' : 'text-paper-dim hover:text-paper'">
                        Solicitante
                    </button>
                </div>
            </nav>

            <main class="px-6 py-8">
                <PanelPrestador v-if="tabActiva === 'prestador'" />
                <PanelSolicitante v-if="tabActiva === 'solicitante'" />
            </main>
        </template>

    </div>
</template>
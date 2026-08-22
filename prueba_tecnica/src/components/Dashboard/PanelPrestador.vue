<script setup>
import { ref, onMounted } from 'vue'
import { crearCita, misCitas, eliminarCita } from '@/services/cita.service'
import { useAuthStore } from '@/stores/auth.store'
import BaseInput from '@/components/interfaz/BaseInput.vue'
import BaseButton from '@/components/interfaz/BaseButton.vue'
import TicketCard from '@/components/interfaz/TicketCard.vue'

const auth = useAuthStore()
const citas = ref([])

const cargandoLista = ref(true)

const descripcion = ref('')
const cuposTotales = ref(1)
const fecha = ref('')
const cargandoForm = ref(false)
const error = ref('')
const exito = ref('')

const eliminando = ref(null) 

async function cargarCitas() {
    cargandoLista.value = true
    try {
        const { data } = await misCitas()
        citas.value = data
    } catch (e) {
        console.error(e)
    } finally {
        cargandoLista.value = false
    }
}

async function enviar() {
    error.value = ''
    exito.value = ''
    cargandoForm.value = true
    try {
        await crearCita({
            descripcion: descripcion.value,
            cupos_totales: Number(cuposTotales.value),
            fecha: fecha.value,
        })
        exito.value = 'Cita creada correctamente'
        descripcion.value = ''
        cuposTotales.value = 1
        fecha.value = ''
        await cargarCitas()
    } catch (e) {
        error.value = e.response?.data?.error || 'No se pudo crear la cita'
    } finally {
        cargandoForm.value = false
    }
}

async function borrarCita(cod) {
    const confirmar = window.confirm('¿Seguro que quieres eliminar esta cita? Esta acción no se puede deshacer.')
    if (!confirmar) return

    eliminando.value = cod
    try {
        await eliminarCita(cod)
        await cargarCitas()
    } catch (e) {
        error.value = e.response?.data?.error || 'No se pudo eliminar la cita'
    } finally {
        eliminando.value = null
    }
}

onMounted(cargarCitas)
</script>

<template>
    <div class="grid gap-8 lg:grid-cols-[380px_1fr]">

        <!-- Formulario -->
        <TicketCard eyebrow="Nueva emisión">
            <template #header>
                <h2 class="font-display text-xl font-semibold text-paper mt-1">Crear cita</h2>
            </template>

            <form @submit.prevent="enviar" class="space-y-5">
                <BaseInput v-model="descripcion" label="Descripción" placeholder="Corte de cabello" />
                <BaseInput v-model="cuposTotales" label="Cupos totales" type="number" placeholder="5" />
                <BaseInput v-model="fecha" label="Fecha" type="date" />

                <p v-if="error" class="font-mono text-sm text-coral">{{ error }}</p>
                <p v-if="exito" class="font-mono text-sm text-teal">{{ exito }}</p>

                <BaseButton type="submit" :loading="cargandoForm">Publicar cita</BaseButton>
            </form>
        </TicketCard>

        
        <div>
            <div class="mb-6 rounded-lg border border-amber/20 bg-surface px-5 py-4">
                <p class="font-mono text-xs uppercase tracking-widest text-paper-dim">Tu código de prestador</p>
                <p class="font-mono text-2xl font-bold text-amber mt-1">{{ auth.usuario?.cod }}</p>
                <p class="font-body text-paper-dim text-xs mt-1">Compártelo con tus clientes para que se suscriban a
                    ti.</p>
            </div>

            <p class="font-mono text-xs uppercase tracking-widest text-paper-dim mb-4">Mis citas</p>
            <p v-if="cargandoLista" class="font-body text-paper-dim">Cargando...</p>
            <p v-else-if="citas.length === 0" class="font-body text-paper-dim">
                Aún no has creado ninguna cita.
            </p>

            <div v-else class="grid gap-4 sm:grid-cols-2">
                <TicketCard v-for="cita in citas" :key="cita.cod" :eyebrow="`Cita #${cita.cod}`">
                    <template #header>
                        <h3 class="font-display text-lg font-semibold text-paper mt-1">{{ cita.descripcion }}</h3>
                        <p class="font-body text-paper-dim text-sm mt-1">{{ cita.fecha }}</p>
                    </template>

                    <div class="flex items-end justify-between">
                        <div>
                            <p class="font-mono text-xs uppercase text-paper-dim">Disponibles</p>
                            <p class="font-mono text-3xl font-bold"
                                :class="cita.cupos_disponibles > 0 ? 'text-amber' : 'text-coral'">
                                {{ String(cita.cupos_disponibles).padStart(2, '0') }}
                            </p>
                        </div>
                        <p class="font-mono text-xs text-paper-dim">/ {{ cita.cupos_totales }} totales</p>
                    </div>

                    <button @click="borrarCita(cita.cod)" :disabled="eliminando === cita.cod" class="mt-4 w-full rounded-lg border border-coral/30 py-2 font-mono text-xs uppercase
                           tracking-widest text-coral/80 transition hover:border-coral hover:text-coral
                           disabled:opacity-50">
                        {{ eliminando === cita.cod ? 'Eliminando...' : 'Eliminar cita' }}
                    </button>
                </TicketCard>
            </div>
        </div>

    </div>
</template> 
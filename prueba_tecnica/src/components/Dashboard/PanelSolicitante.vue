<script setup>
import { ref, onMounted } from 'vue'
import { suscribirse } from '@/services/suscripcion.service'
import { citasDisponibles } from '@/services/cita.service'
import { asignarCupo, misCupos } from '@/services/cupo.service'
import BaseInput from '@/components/interfaz/BaseInput.vue'
import BaseButton from '@/components/interfaz/BaseButton.vue'
import TicketCard from '@/components/interfaz/TicketCard.vue'

const citas = ref([])
const cargandoLista = ref(true)
const cuposTomados = ref(new Set())

const codPrestador = ref('')
const cargandoSus = ref(false)
const errorSus = ref('')
const exitoSus = ref('')

const tomandoCupo = ref(null)
const errorCupo = ref('')

async function cargarCitas() {
    cargandoLista.value = true
    try {
        const { data } = await citasDisponibles()
        citas.value = data
    } catch (e) {
        console.error(e)
    } finally {
        cargandoLista.value = false
    }
}

async function cargarMisCupos() {
    try {
        const { data } = await misCupos()
        cuposTomados.value = new Set(data.map((c) => c.cod_cita))
    } catch (e) {
        console.error(e)
    }
}

async function enviarSuscripcion() {
    errorSus.value = ''
    exitoSus.value = ''
    cargandoSus.value = true
    try {
        await suscribirse(Number(codPrestador.value))
        exitoSus.value = 'Suscripción exitosa'
        codPrestador.value = ''
        await cargarCitas()
    } catch (e) {
        errorSus.value = e.response?.data?.error || 'No se pudo suscribir'
    } finally {
        cargandoSus.value = false
    }
}

async function tomarCupo(cod_cita) {
    errorCupo.value = ''
    tomandoCupo.value = cod_cita
    try {
        await asignarCupo(cod_cita)
        await Promise.all([cargarCitas(), cargarMisCupos()])
    } catch (e) {
        errorCupo.value = e.response?.data?.error || 'No se pudo asignar el cupo'
    } finally {
        tomandoCupo.value = null
    }
}

onMounted(() => {
    cargarCitas()
    cargarMisCupos()
})
</script>

<template>
    <div class="grid gap-8 lg:grid-cols-[380px_1fr]">


        <TicketCard eyebrow="Nueva conexión">
            <template #header>
                <h2 class="font-display text-xl font-semibold text-paper mt-1">Suscribirme a un prestador</h2>
            </template>

            <form @submit.prevent="enviarSuscripcion" class="space-y-5">
                <BaseInput v-model="codPrestador" label="Código de usuario del prestador" type="number"
                    placeholder="1" />

                <p v-if="errorSus" class="font-mono text-sm text-coral">{{ errorSus }}</p>
                <p v-if="exitoSus" class="font-mono text-sm text-teal">{{ exitoSus }}</p>

                <BaseButton type="submit" :loading="cargandoSus">Suscribirme</BaseButton>
            </form>
        </TicketCard>


        <div>
            <p class="font-mono text-xs uppercase tracking-widest text-paper-dim mb-4">Citas disponibles</p>

            <p v-if="errorCupo" class="font-mono text-sm text-coral mb-4">{{ errorCupo }}</p>

            <p v-if="cargandoLista" class="font-body text-paper-dim">Cargando...</p>
            <p v-else-if="citas.length === 0" class="font-body text-paper-dim">
                Suscríbete a un prestador para ver sus citas aquí.
            </p>

            <div v-else class="grid gap-4 sm:grid-cols-2">
                <TicketCard v-for="cita in citas" :key="cita.cod" :eyebrow="`Cita #${cita.cod}`">
                    <template #header>
                        <h3 class="font-display text-lg font-semibold text-paper mt-1">{{ cita.descripcion }}</h3>
                        <p class="font-body text-paper-dim text-sm mt-1">{{ cita.fecha }}</p>
                    </template>

                    <div class="flex items-end justify-between mb-4">
                        <div>
                            <p class="font-mono text-xs uppercase text-paper-dim">Disponibles</p>
                            <p class="font-mono text-3xl font-bold"
                                :class="cita.cupos_disponibles > 0 ? 'text-amber' : 'text-coral'">
                                {{ String(cita.cupos_disponibles).padStart(2, '0') }}
                            </p>
                        </div>
                        <p class="font-mono text-xs text-paper-dim">/ {{ cita.cupos_totales }} totales</p>
                    </div>

                    <p v-if="cuposTomados.has(cita.cod)" class="font-mono text-sm text-teal text-center py-2">
                        ✓ Ya tienes cupo aquí
                    </p>
                    <BaseButton v-else variant="ghost" :loading="tomandoCupo === cita.cod"
                        :disabled="cita.cupos_disponibles === 0" @click="tomarCupo(cita.cod)">
                        {{ cita.cupos_disponibles === 0 ? 'Sin cupos' : 'Tomar cupo' }}
                    </BaseButton>
                </TicketCard>
            </div>
        </div>

    </div>
</template>
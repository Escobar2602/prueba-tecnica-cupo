<script setup>
defineProps({
    type: { type: String, default: 'button' },
    variant: { type: String, default: 'primary' }, 
    loading: { type: Boolean, default: false },
})
</script>

<template>
    <button :type="type" :disabled="loading" class="w-full rounded-lg py-3 font-display font-semibold uppercase tracking-wide
           transition disabled:cursor-not-allowed disabled:opacity-60" :class="variant === 'primary'
            ? 'bg-amber text-ink hover:brightness-110'
            : 'border border-white/15 text-paper hover:border-amber hover:text-amber'">
        <span v-if="loading">Procesando...</span>
        <slot v-else />
    </button>
</template>
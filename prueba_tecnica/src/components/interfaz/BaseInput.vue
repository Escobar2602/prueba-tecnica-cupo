<script setup>
defineProps({
    modelValue: String,
    label: String,
    type: { type: String, default: 'text' },
    placeholder: String,
})
defineEmits(['update:modelValue'])
</script>

<template>
    <label class="block">
        <span class="font-mono text-xs uppercase tracking-widest text-paper-dim">{{ label }}</span>
        <input :type="type" :value="modelValue" @input="$emit('update:modelValue', $event.target.value)"
            :placeholder="placeholder" class="mt-2 w-full rounded-lg border border-white/10 bg-surface-light px-4 py-3
             font-body text-paper placeholder:text-paper-dim/40
             outline-none transition focus:border-amber focus:ring-1 focus:ring-amber" />
    </label>
</template>
<script setup>
defineProps({
    eyebrow: String,
})
</script>

<template>
    <div class="relative rounded-2xl border border-white/5 bg-surface shadow-2xl shadow-black/40">
        <div class="px-8 pb-6 pt-8">
            <p v-if="eyebrow" class="font-mono text-xs uppercase tracking-[0.2em] text-amber/80">
                {{ eyebrow }}
            </p>
            <slot name="header" />
        </div>

        <div class="relative">
            <div class="border-t border-dashed border-white/15"></div>
            <div class="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-ink"></div>
            <div class="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-ink"></div>
        </div>

        <div class="px-8 pb-8 pt-6">
            <slot />
        </div>
    </div>
</template>
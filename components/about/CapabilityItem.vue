<template>
  <div class="capability">
    <span class="value">{{ value }}</span>
    <span class="label">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  value: number
}>()
</script>

<style scoped lang="scss">
.capability {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.value {
  font-size: clamp(2.2rem, 4vw, 3.2rem);
  font-weight: 700;
  color: var(--accent);
}

.label {
  font-size: 0.9rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  opacity: 0.65;
}
</style>

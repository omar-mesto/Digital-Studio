<template>
  <button class="theme-toggle" @click="toggle">
    <span v-if="theme === 'dark'">☀</span>
    <span v-else>☾</span>
  </button>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
const { theme, toggle } = useTheme()
</script>

<style scoped>
.theme-toggle {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: none;
  background: var(--bg-soft);
  color: var(--text);
  font-size: 1.2rem;
  cursor: pointer;
  z-index: 20;

  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  transition: all 0.4s ease;
}

.theme-toggle:hover {
  transform: translateY(-4px);
}
</style>

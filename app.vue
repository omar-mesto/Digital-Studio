<template>
    <ClientOnly>
      <NuxtPage />
      <ThemeToggle />
    </ClientOnly>
</template>

<script lang="ts" setup>
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
</script>
<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>

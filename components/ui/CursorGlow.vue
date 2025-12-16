<template>
  <div class="cursor-glow" ref="cursor"></div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const cursor = ref<HTMLDivElement | null>(null)

onMounted(() => {
  window.addEventListener('mousemove', (e) => {
    if (!cursor.value) return
    cursor.value.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
  })
})
</script>

<style scoped>
.cursor-glow {
  position: fixed;
  top: 0;
  left: 0;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(159,94,247,0.2), transparent 60%);
  border-radius: 50%;
  pointer-events: none;
  mix-blend-mode: lighten;
  transition: transform 0.1s ease-out;
  z-index: 9999;
}
</style>

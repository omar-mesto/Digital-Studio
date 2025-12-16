<template>
  <button class="btn-magic" @mousemove="onMove" @mouseleave="onLeave">
    <slot />
    <span class="glow" ref="glow"></span>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const glow = ref<HTMLSpanElement | null>(null)

function onMove(e: MouseEvent) {
  if (!glow.value) return
  const rect = (e.target as HTMLElement).getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  glow.value.style.left = `${x}px`
  glow.value.style.top = `${y}px`
}

function onLeave() {
  if (glow.value) glow.value.style.opacity = '0'
}
</script>

<style scoped lang="scss">
.btn-magic {
  position: relative;
  overflow: hidden;
  background: linear-gradient(90deg, #4e6ef2, #9f5ef7);
  border: none;
  border-radius: 50px;
  color: white;
  padding: 1rem 2rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s ease;

  &:hover { transform: translateY(-3px); }

  .glow {
    position: absolute;
    width: 120px;
    height: 120px;
    background: radial-gradient(circle, rgba(255,255,255,0.3), transparent);
    border-radius: 50%;
    pointer-events: none;
    transform: translate(-50%, -50%);
    transition: opacity 0.4s;
  }
}
</style>

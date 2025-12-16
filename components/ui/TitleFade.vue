<template>
  <h2 ref="el" class="title-fade"><slot /></h2>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { gsap } from 'gsap'

const el = ref<HTMLElement | null>(null)

onMounted(() => {
  if (el.value) {
    gsap.from(el.value, { opacity: 0, y: 40, duration: 1, ease: 'power3.out' })
  }
})
</script>

<style scoped>
.title-fade {
  font-size: 2.4rem;
  font-weight: 700;
  color: white;
  text-align: center;
}
</style>

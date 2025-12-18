<template>
  <section class="testimonials-section">
    <h2>What Clients Say</h2>

    <div class="carousel" ref="wrap">
      <TestimonialCard
        v-for="t in testimonials"
        :key="t.name"
        v-bind="t"
        class="item"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TestimonialCard from './TestimonialCard.vue'
import { testimonials } from './testimonials.data'
import { useTestimonialsAnimation } from './useTestimonialsAnimation'

const wrap = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!wrap.value) return
  const items = Array.from(
    wrap.value.querySelectorAll<HTMLElement>('.item')
  )
  useTestimonialsAnimation(wrap.value, items)
})
</script>

<style scoped lang="scss">
.testimonials-section {
  padding: 4rem 6vw;
  text-align: center;
  background: var(--bg);
}

h2 {
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: clamp(2.4rem, 4vw, 3.6rem);
  margin-bottom: 4rem;
}

.carousel {
  position: relative;
  min-height: 220px;
  display: flex;
  justify-content: center;
}
</style>

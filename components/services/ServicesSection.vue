<template>
  <section class="services-section" ref="section">
    <header class="services-header">
      <h2>Our Services</h2>
      <p>We design and build immersive digital experiences.</p>
    </header>

    <div class="services-grid">
      <ServiceCard v-for="s in services" :key="s.id" :service="s" />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ServiceCard from './ServiceCard.vue'
import { services } from './services.data'
import { useServicesAnimation } from './useServicesAnimation'

const section = ref<HTMLElement | null>(null)

onMounted(() => {
  if (section.value) useServicesAnimation(section.value)
})
</script>

<style scoped lang="scss">
.services-section {
  padding: 9rem 6vw;
  background: var(--bg);
}

.services-header {
  margin-bottom: 4rem;

h2 {
  font-size: clamp(2.6rem, 4.5vw, 4.2rem);
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

  p {
    margin-top: 0.9rem;
    color: var(--text-muted);
    max-width: 52ch;
  }
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2.6rem;
}

@media (max-width: 900px) {
  .services-grid { grid-template-columns: 1fr; }
}

.services-grid:hover :deep(.service-card) {
  opacity: 0.45;
  filter: saturate(0.6);
}
.services-grid:hover :deep(.service-card:hover) {
  opacity: 1;
  filter: saturate(1);
}
</style>

<template>
  <section class="portfolio-section" ref="section">
    <header class="portfolio-header">
      <h2>Selected Work</h2>
      <p>Some of our favorite digital experiences crafted for modern brands.</p>
    </header>

    <div class="portfolio-grid">
      <ProjectCard
        v-for="p in projects"
        :key="p.id"
        :project="p"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import ProjectCard from './ProjectCard.vue'
import { projects } from './projects.data'
import { usePortfolioAnimation } from './usePortfolioAnimation'

const section = ref<HTMLElement | null>(null)

onMounted(() => {
  if (section.value) usePortfolioAnimation(section.value)
})
</script>

<style scoped lang="scss">
.portfolio-section {
  padding: .5rem 6vw;
  background: var(--bg);
}

.portfolio-header {
  margin-bottom: 4.5rem;

  h2 {
    background: linear-gradient(90deg, var(--accent), var(--accent-2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-size: clamp(2.6rem, 4.5vw, 4.2rem);
  }

  p {
    margin-top: 0.9rem;
    color: var(--text-muted);
    max-width: 52ch;
  }
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2.8rem;
}

@media (max-width: 1100px) {
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>

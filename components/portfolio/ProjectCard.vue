<template>
  <article class="project-card" ref="card">
    <div class="project-media">
      <img :src="project.image" :alt="project.title" />
      <div class="project-overlay"></div>
    </div>

    <div class="project-info">
      <span class="project-category">{{ project.category }}</span>
      <h3 class="project-title">{{ project.title }}</h3>
      <span class="project-arrow">↗</span>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { ProjectItem } from './projects.data'
import { useMagneticHover } from '../services/useMagneticHover'

defineProps<{ project: ProjectItem }>()

const card = ref<HTMLElement | null>(null)

onMounted(() => {
  if (card.value) useMagneticHover(card.value)
})
</script>

<style scoped lang="scss">
.project-card {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  cursor: pointer;
  background: var(--bg-soft);
  transform-style: preserve-3d;
}

.project-media {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.05);
    transition: transform 0.9s ease;
  }
}

.project-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0, 0, 0, 0.65),
    rgba(0, 0, 0, 0.15),
    transparent
  );
  opacity: 0;
  transition: opacity 0.6s ease;
}

.project-info {
  position: absolute;
  bottom: 0;
  left: 0;
  padding: 2rem;
  color: #fff;
  transform: translateY(20px);
  transition: transform 0.6s ease;

  .project-category {
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    opacity: 0.7;
  }

  .project-title {
    font-size: 1.8rem;
    margin-top: 0.4rem;
  }

  .project-arrow {
    display: inline-block;
    margin-top: 1rem;
    font-size: 1.4rem;
    transform: translate(-4px, 4px);
    transition: transform 0.4s ease;
  }
}

.project-card:hover {
  img {
    transform: scale(1.15);
  }

  .project-overlay {
    opacity: 1;
  }

  .project-info {
    transform: translateY(0);
  }

  .project-arrow {
    transform: translate(0, 0);
  }
}
</style>

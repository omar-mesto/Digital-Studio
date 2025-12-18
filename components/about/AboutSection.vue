<template>
  <section class="about-section" ref="section">
    <div class="about-grid">
      <div class="about-text">
        <h2>
          Designing experiences <br />
          <span>that move people</span>
        </h2>

        <p>
          Digital Studio is a creative technology company focused on crafting
          immersive, high-performance digital products that blend design,
          motion, and engineering into one seamless experience.
        </p>

        <p class="muted">
          We believe great digital products are not just built — they are
          carefully designed, animated, and refined to feel effortless.
        </p>
      </div>

      <div class="about-caps">
        <CapabilityItem
          v-for="c in capabilities"
          :key="c.label"
          :label="c.label"
          :value="c.value"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import CapabilityItem from './CapabilityItem.vue'
import { capabilities } from './about.data'
import { useAboutAnimation } from './useAboutAnimation'

const section = ref<HTMLElement | null>(null)

onMounted(() => {
  if (section.value) useAboutAnimation(section.value)
})
</script>

<style scoped lang="scss">
.about-section {
  padding: 10rem 6vw;
  background: var(--bg-soft);
}

.about-grid {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 6rem;
}

.about-text h2 {
  font-size: clamp(2.8rem, 5vw, 4.2rem);
  line-height: 1.05;

  span {
    background: linear-gradient(90deg, var(--accent), var(--accent-2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.about-text p {
  margin-top: 1.6rem;
  max-width: 52ch;
  color: var(--text-muted);
}

.about-text .muted {
  opacity: 0.75;
}

.about-caps {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 3.4rem;
}

@media (max-width: 900px) {
  .about-grid {
    grid-template-columns: 1fr;
  }

  .about-caps {
    grid-template-columns: 1fr 1fr;
  }
}
</style>

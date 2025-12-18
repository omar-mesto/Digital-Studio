<template>
  <section class="cta-section" ref="section">
    <h2>Let’s build something amazing</h2>
    <p>
      Ready to turn your idea into an unforgettable digital experience?
    </p>

    <button class="cta-btn">Get in touch</button>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCTAAnimation } from './useCTAAnimation'

const section = ref<HTMLElement | null>(null)

onMounted(() => {
  if (section.value) useCTAAnimation(section.value)
})
</script>

<style scoped lang="scss">
.cta-section {
  padding: 9rem 6vw;
  text-align: center;
  background: linear-gradient(
    180deg,
    var(--bg-soft),
    var(--bg)
  );
}

h2 {
  font-size: clamp(2.8rem, 5vw, 4.4rem);
}

p {
  margin-top: 1.2rem;
  color: var(--text-muted);
}

.cta-btn {
  margin-top: 3rem;
  padding: 1.2rem 2.8rem;
  border-radius: 999px;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: linear-gradient(90deg, var(--accent), var(--accent-2));
  color: #fff;
}
</style>

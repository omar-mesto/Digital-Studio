<template>
  <section class="hero-cinematic">
    <canvas ref="canvas" class="hero-canvas"></canvas>

    <div class="hero-overlay">
      <h1 class="hero-title">
        We Build <span> Digital Experiences</span>
      </h1>

      <p class="hero-subtitle">
        A cinematic blend of light, motion, and creative code.
      </p>

      <button class="hero-btn">
        Experience the Future
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
const { createCinematicScene } = await import('./HeroScene')
import { useCinematicAnimation } from './useCinematicAnimation'

const canvas = ref<HTMLCanvasElement | null>(null)

onMounted(async () => {
  if (!canvas.value) return

  const { camera, animate } = createCinematicScene(canvas.value)

  useCinematicAnimation(camera)

  await nextTick()
  animate()
})
</script>

<style scoped lang="scss">
.hero-cinematic {
  position: relative;
  width: 100%;
  height: 100vh;
  padding: 2rem;
  overflow: hidden;
  background: var(--bg);
}

.hero-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.hero-overlay {
  position: relative;
  z-index: 2;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--text);
}

.hero-title {
  font-size: clamp(2rem, 5vw, 4.5rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--accent);

  span {
    background: linear-gradient(
      90deg,
      var(--accent-2),
      var(--accent)
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
}

.hero-subtitle {
  margin-top: 1.2rem;
  max-width: 720px;
  font-size: 1.4rem;
  color: var(--text-muted);
}

.hero-btn {
  margin-top: 3rem;
  padding: 1rem;
  border-radius: 40px;
  border: none;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  background: linear-gradient(
    90deg,
    var(--accent-2),
    var(--accent)
  );
  color: #fff;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 0 35px color-mix(
      in srgb,
      var(--accent),
      transparent 30%
    );
  }
}
</style>

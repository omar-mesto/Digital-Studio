<template>
  <section class="hero-cinematic">
    <canvas ref="canvas" class="hero-canvas"></canvas>

    <div class="hero-overlay">
      <h1 class="hero-title">Digital Worlds <span>Reimagined</span></h1>
      <p class="hero-subtitle">An immersive experience powered by motion, light, and code.</p>
      <button class="hero-btn">Enter the Experience</button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { createCinematicScene } from '~/components/HeroScene'
import { useCinematicAnimation } from '~/components/useCinematicAnimation'

const canvas = ref<HTMLCanvasElement | null>(null)

onMounted(() => {
  if (!canvas.value) return

  const { scene, camera, composer, animate } = createCinematicScene(canvas.value)
  useCinematicAnimation(scene, camera)

  animate()
})
</script>

<style scoped lang="scss">
.hero-cinematic {
  position: relative;
  height: 100vh;
  overflow: hidden;
  background: #000;

  .hero-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  .hero-overlay {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: #fff;
    text-align: center;
  }

  .hero-title {
    font-size: 4rem;
    font-weight: 700;

    span {
      -webkit-background-clip: text;
      background: linear-gradient(90deg, #4e6ef2, #9f5ef7);
      -webkit-text-fill-color: transparent;
    }
  }

  .hero-subtitle {
    margin-top: 1rem;
    font-size: 1.3rem;
    max-width: 700px;
    color: #ccc;
  }

  .hero-btn {
    margin-top: 2rem;
    padding: 1rem 2rem;
    background: linear-gradient(90deg, #4e6ef2, #9f5ef7);
    border: none;
    border-radius: 40px;
    color: white;
    cursor: pointer;
    font-size: 1rem;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 0 25px rgba(159, 94, 247, 0.6);
    }
  }
}

.hero-cinematic {
  position: relative;
  height: 200vh;
  overflow: hidden;
}
</style>

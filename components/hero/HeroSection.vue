<template>
  <section class="hero-cinematic">
    <canvas ref="canvas" class="hero-canvas"></canvas>
    <div class="hero-overlay">
      <h1 class="hero-title">
        Crafting <span>Digital Dreams</span>
      </h1>
      <p class="hero-subtitle">
        A cinematic blend of light, motion, and creative code.
      </p>
      <button class="hero-btn">Experience the Future </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { createCinematicScene } from './HeroScene'
import { useCinematicAnimation } from './useCinematicAnimation'

const canvas = ref<HTMLCanvasElement | null>(null)

onMounted(() => {
  if (!canvas.value) return

  const { scene, camera, composer, animate } = createCinematicScene(canvas.value)
  useCinematicAnimation(scene, camera)
  animate()
})
</script>

<style scoped lang="scss">
@use "../../assets/styles/abstracts/_variables.scss" as *;
@use "../../assets/styles/abstracts/_mixins.scss" as *;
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
    letter-spacing: -1px;
    text-transform: uppercase;
    line-height: 1.1;
    color: #9f5ef7;

    span {
      background: linear-gradient(90deg, #4e6ef2, #9f5ef7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  }

  .hero-subtitle {
    margin-top: 1rem;
    font-size: 1.4rem;
    max-width: 700px;
    color: #c9c9c9;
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
    font-weight: 600;
    transition: all 0.3s ease;
    letter-spacing: 0.5px;

    &:hover {
      transform: translateY(-6px);
      box-shadow: 0 0 35px rgba(159, 94, 247, 0.7);
    }
  }
}
</style>

<template>
  <article class="service-card" ref="card" @click="go">
    <div class="service-top">
      <ServiceIcon :name="service.icon" />
      <span class="service-index">{{ service.id }}</span>
    </div>

    <h3 class="service-title">{{ service.title }}</h3>
    <p class="service-desc">{{ service.desc }}</p>

    <div class="service-cta">
      <span>View details</span>
      <span class="arrow">↗</span>
    </div>
  </article>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import ServiceIcon from './ServiceIcon.vue'
import { useMagneticHover } from './useMagneticHover'
import { serviceClickNavigate } from './useServiceClickNavigate'
import type { ServiceItem } from './services.types'

const props = defineProps<{ service: ServiceItem }>()
const router = useRouter()

const card = ref<HTMLElement | null>(null)
let cleanup: null | (() => void) = null

onMounted(() => {
  if (card.value) cleanup = useMagneticHover(card.value)
})

onBeforeUnmount(() => cleanup?.())

const go = async () => {
  if (!card.value) return
  await serviceClickNavigate(card.value, router, `/services/${props.service.slug}`)
}
</script>

<style scoped lang="scss">
.service-card {
  position: relative;
  padding: 2.6rem 2.8rem;
  border-radius: 28px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(78, 110, 242, 1);
  box-shadow: 0 0 25px rgba(0, 0, 0, 0.082);
  cursor: pointer;
  transform-style: preserve-3d;
  overflow: hidden;
  transition: opacity .35s ease, transform .45s ease;
  will-change: transform;

  --mx: 50%;
  --my: 50%;
}

.service-card::before {
  content: '';
  position: absolute;
  inset: -1px;
  background: radial-gradient(
    420px circle at var(--mx) var(--my),
    rgba(100, 0, 239, 0.601),
    rgba(78, 110, 242, 0.08),
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.35s ease;
}

.service-card:hover::before { opacity: 1; }

.service-card:hover {
  transform: translateY(-14px) scale(1.03);
}

.service-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.6rem;
  color: var(--text);
}

.service-index {
  font-size: 0.78rem;
  letter-spacing: 0.35em;
  opacity: 0.25;
}

.service-title {
  font-size: 1.9rem;
  margin-bottom: 0.6rem;
}

.service-desc {
  opacity: 0.65;
  max-width: 44ch;
}

.service-cta {
  margin-top: 1.8rem;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  opacity: 0.8;
}

.arrow {
  transform: translateY(-1px);
  transition: transform .3s ease;
}
.service-card:hover .arrow {
  transform: translate(4px, -4px);
}

.service-card:hover :deep(.svc-icon path) {
  stroke-dashoffset: 0;
}
</style>

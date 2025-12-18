<template>
  <main class="service-page">
    <div class="wrap">
      <NuxtLink to="/" class="back">← Back</NuxtLink>
      <h1 class="title">{{ slug }}</h1>
      <p class="hint">This is a placeholder page for cinematic transitions.</p>
    </div>
  </main>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug || 'service'))
</script>

<style scoped>
.service-page {
  min-height: 100vh;
  padding: 8rem 6vw;
}
.wrap { max-width: 900px; }
.back { opacity: .7; text-decoration: none; }
.title { margin-top: 2rem; font-size: clamp(2.2rem, 4vw, 4rem); }
.hint { opacity: .7; margin-top: 1rem; }
</style>

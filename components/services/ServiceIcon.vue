<template>
  <svg
    class="svc-icon"
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <template v-if="name === 'web'">
      <path d="M10 14h28v20H10V14Z" />
      <path d="M10 18h28" />
      <path d="M14 16h2" />
      <path d="M18 16h2" />
    </template>

    <template v-else-if="name === 'ux'">
      <path d="M10 36V12h28v24H10Z" />
      <path d="M16 28l6-6 5 5 7-7" />
    </template>

    <template v-else-if="name === 'brand'">
      <path d="M14 34V14h16l4 4v16H14Z" />
      <path d="M30 14v6h6" />
      <path d="M18 28h12" />
    </template>

    <template v-else-if="name === 'motion'">
      <path d="M12 34V14" />
      <path d="M18 30V18" />
      <path d="M24 34V14" />
      <path d="M30 30V18" />
      <path d="M36 34V14" />
    </template>

    <template v-else>
      <path d="M24 10c6 0 10 4 10 10s-4 10-10 10-10-4-10-10 4-10 10-10Z" />
      <path d="M16 34l-4 4" />
      <path d="M32 34l4 4" />
      <path d="M24 30v8" />
    </template>
  </svg>
</template>

<script setup lang="ts">
defineProps<{ name: 'web' | 'ux' | 'brand' | 'motion' | 'xr' }>()
</script>

<style scoped>
.svc-icon {
  width: 44px;
  height: 44px;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  opacity: 0.9;
}
.svc-icon path {
  stroke-dasharray: 140;
  stroke-dashoffset: 140;
  transition: stroke-dashoffset 0.9s ease;
}
</style>

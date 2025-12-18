<template>
  <article class="testimonial-card">
    <p class="quote">“{{ quote }}”</p>

    <div class="author">
      <strong>{{ name }}</strong>
      <span>{{ role }}</span>
    </div>
  </article>
</template>

<script setup lang="ts">
defineProps<{
  quote: string
  name: string
  role: string
}>()
</script>

<style scoped lang="scss">
.testimonial-card {
  max-width: 640px;
  text-align: center;
}

.quote {
  font-size: 1.4rem;
  line-height: 1.6;
  color: var(--text);
}

.author {
  margin-top: 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  opacity: 0.75;

  strong {
    font-weight: 600;
  }

  span {
    font-size: 0.85rem;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
}
</style>

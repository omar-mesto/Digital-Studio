<template>
  <main>
    <section ref="heroSection" class="hero-section">
      <HeroSection />
    </section>
    <section ref="storySection" class="story-section">
      <ServicesSection />
    </section>
    <section ref="projectSection" class="project-section">
      <PortfolioSection />
    </section>
    <section ref="aboutSection" class="about-section">
      <AboutSection />
    </section>
    <section ref="testimonialsSection" class="testimonials-section">
      <TestimonialsSection />
    </section>
    <section ref="ctaSection" class="cta-section">
      <CTASection />
    </section>
  </main>
</template>

<script setup lang="ts">
import HeroSection from '@/components/hero/HeroSection.vue';
import ServicesSection from '@/components/services/ServicesSection.vue';
import PortfolioSection from '@/components/portfolio/PortfolioSection.vue';
import AboutSection from '@/components/about/AboutSection.vue';
import TestimonialsSection from '@/components/testimonials/TestimonialsSection.vue';
import CTASection from '@/components/cta/CTASection.vue';

</script>

<style lang="scss" scoped>
.hero-section {
  height: 100vh;
}
</style>

<script setup lang="ts">
import heroUrl from '@/assets/images/hero-gray.webp'
import { heroPhoto } from '@/data/media'
import { homeCopy } from '@/data/home'
import { site } from '@/data/site'
import BaseButton from '@/components/ui/BaseButton.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section class="hero">
    <img
      class="hero__photo"
      :src="heroUrl"
      :alt="heroPhoto.alt"
      width="1600"
      height="817"
      fetchpriority="high"
      decoding="async"
    />
    <div class="hero__veil" aria-hidden="true" />
    <div class="container hero__content">
      <SectionTitle :level="1" :title="site.tagline" :subtitle="site.slogan" tone="on-dark" />
      <div class="hero__actions">
        <BaseButton to="/formations" skew>{{ homeCopy.seeFormations }}</BaseButton>
        <BaseButton to="/contact" variant="white" skew>{{ homeCopy.signup }}</BaseButton>
      </div>
      <p class="hero__credit">
        Photo :
        <a :href="heroPhoto.authorUrl" target="_blank" rel="noopener noreferrer">
          {{ heroPhoto.author }}
          <span class="sr-only"> (nouvelle fenêtre)</span>
        </a>
        —
        <a :href="heroPhoto.licenseUrl" target="_blank" rel="noopener noreferrer">
          {{ heroPhoto.license }}
          <span class="sr-only"> (nouvelle fenêtre)</span>
        </a>
        — {{ heroPhoto.modification }}
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: clamp(32rem, 82vh, 42rem);
  overflow: hidden;
  color: var(--color-white);
}

.hero__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
}

.hero__veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(31, 31, 33, 0.35), rgba(31, 31, 33, 0.72));
}

.hero__content {
  position: relative;
  z-index: 1;
  padding: 4.5rem 0 2.25rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.4rem;
}

.hero__credit {
  margin: 1.75rem 0 0;
  max-width: 40rem;
  font-size: 0.75rem;
  line-height: 1.4;
}

.hero__credit a {
  color: var(--color-white);
}

.hero__credit a:hover {
  color: var(--color-white);
}

@media (max-width: 520px) {
  .hero__actions :deep(.btn) {
    width: 100%;
  }
}

@media (min-width: 768px) {
  .hero__veil {
    background: linear-gradient(
      100deg,
      rgba(31, 31, 33, 0.78) 0%,
      rgba(31, 31, 33, 0.48) 52%,
      rgba(31, 31, 33, 0.18) 100%
    );
  }
}
</style>

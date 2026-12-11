<script setup lang="ts">
import { notFoundCopy } from '@/data/seo'
import { site } from '@/data/site'
import BaseButton from '@/components/ui/BaseButton.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="page">
    <div class="container miss">
      <p class="miss__code" aria-hidden="true">404</p>
      <SectionTitle :title="notFoundCopy.title" :level="1" />
      <p class="lead">{{ notFoundCopy.lead }}</p>
      <div class="miss__actions">
        <BaseButton to="/" skew>{{ notFoundCopy.home }}</BaseButton>
        <BaseButton to="/formations" variant="outline">{{ notFoundCopy.formations }}</BaseButton>
      </div>
      <p class="miss__phone">
        <a :href="site.phoneHref">{{ site.phoneDisplay }}</a>
      </p>
    </div>
  </section>
</template>

<style scoped>
.miss__code {
  margin: 0 0 0.75rem;
  font-family: var(--font-title);
  font-size: clamp(4rem, 12vw, 6.5rem);
  font-weight: 800;
  font-style: italic;
  line-height: 0.8;
  letter-spacing: 0.04em;
  color: var(--color-primary);
}

.miss__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.miss__phone {
  margin: 1.25rem 0 0;
  font-weight: 700;
}

.miss__phone a {
  color: var(--color-dark);
  text-decoration: none;
}

.miss__phone a:hover {
  color: var(--color-primary);
}
</style>

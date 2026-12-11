<script setup lang="ts">
import { Phone } from 'lucide-vue-next'
import { homeCopy } from '@/data/home'
import { site } from '@/data/site'
import RedBanner from '@/components/ui/RedBanner.vue'
import SocialLinks from '@/components/layout/SocialLinks.vue'
</script>

<template>
  <RedBanner as="section">
    <div class="cta">
      <h2>{{ homeCopy.ctaTitle }}</h2>
      <a class="cta__phone" :href="site.phoneHref">
        <Phone :size="20" aria-hidden="true" />
        {{ site.phoneDisplay }}
      </a>
      <SocialLinks />
    </div>
  </RedBanner>
</template>

<style scoped>
.cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 1rem 1.75rem;
  padding: 0.35rem 0;
  text-align: center;
}

.cta__phone {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: var(--color-white);
  font-size: 1.35rem;
  font-weight: 800;
  text-decoration: none;
}

.cta__phone:hover {
  color: var(--color-white);
  text-decoration: underline;
}

.cta__phone:focus-visible {
  outline-color: var(--color-white);
}

@media (min-width: 900px) {
  .cta {
    justify-content: space-between;
    text-align: left;
  }
}
</style>

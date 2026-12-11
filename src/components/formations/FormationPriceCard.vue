<script setup lang="ts">
import { Phone } from 'lucide-vue-next'
import { homeCopy } from '@/data/home'
import { site } from '@/data/site'
import type { Formation } from '@/types'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps<{ formation: Formation }>()
</script>

<template>
  <aside class="price" aria-label="Tarif et inscription">
    <p class="price__kicker">Tarif</p>
    <p class="price__value">{{ formation.priceLabel }}</p>
    <BaseButton :to="`/contact?formation=${formation.slug}`" skew block>
      {{ homeCopy.signup }}
    </BaseButton>
    <a class="price__phone" :href="site.phoneHref">
      <Phone :size="18" aria-hidden="true" />
      {{ site.phoneDisplay }}
    </a>
  </aside>
</template>

<style scoped>
.price {
  padding: 1.25rem 1.15rem 1.35rem;
  border-top: 4px solid var(--color-primary);
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
  text-align: center;
}

.price__kicker {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.price__value {
  margin: 0.4rem 0 1rem;
  font-family: var(--font-title);
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  font-weight: 800;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.price__phone {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin-top: 0.9rem;
  color: var(--color-dark);
  font-weight: 700;
  text-decoration: none;
}

.price__phone:hover {
  color: var(--color-primary);
}
</style>

<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import { Bike, Car, CarFront, Gauge, Motorbike, Scooter } from 'lucide-vue-next'
import type { Formation, FormationIcon } from '@/types'

defineProps<{ formation: Formation }>()

const icons: Record<FormationIcon, FunctionalComponent> = {
  Car,
  CarFront,
  Scooter,
  Bike,
  Motorbike,
  Gauge,
}
</script>

<template>
  <RouterLink class="card" :to="`/formations/${formation.slug}`">
    <span class="card__icon" aria-hidden="true">
      <component :is="icons[formation.icon]" :size="28" />
    </span>
    <h3 class="card__title">{{ formation.title }}</h3>
    <p class="card__sub">{{ formation.subtitle }}</p>
  </RouterLink>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1.15rem 1.15rem 1.3rem;
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
  color: inherit;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.card:hover {
  color: inherit;
  transform: translateY(-3px);
}

.card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 0.85rem;
  border-radius: 12px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.card__title {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.7rem;
  font-weight: 800;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.card__sub {
  margin: 0.4rem 0 0;
  color: var(--color-dark);
}
</style>

<script setup lang="ts">
import { Car, Motorbike } from 'lucide-vue-next'
import { homeCopy } from '@/data/home'
import { vehicules } from '@/data/vehicules'
import SectionTitle from '@/components/ui/SectionTitle.vue'

function isMoto(slug: string) {
  return slug.startsWith('permis-a')
}
</script>

<template>
  <section v-reveal class="fleet">
    <div class="container">
      <SectionTitle :title="homeCopy.fleetTitle" />
      <ul class="fleet__grid">
        <li v-for="vehicle in vehicules" :key="vehicle.id">
          <RouterLink class="fleet__card" :to="`/formations/${vehicle.formationSlug}`">
            <span class="fleet__icon" aria-hidden="true">
              <Motorbike v-if="isMoto(vehicle.formationSlug)" :size="28" />
              <Car v-else :size="28" />
            </span>
            <h3>{{ vehicle.name }}</h3>
            <p>{{ vehicle.usage }}</p>
          </RouterLink>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.fleet {
  padding: 3.25rem 0 3.5rem;
}

.fleet__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

.fleet__card {
  display: block;
  height: 100%;
  padding: 1.15rem 1.15rem 1.3rem;
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
  color: inherit;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.fleet__card:hover {
  color: inherit;
  transform: translateY(-3px);
}

.fleet__icon {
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

.fleet__card h3 {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.55rem;
  font-weight: 800;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.fleet__card p {
  margin: 0.45rem 0 0;
}

@media (min-width: 768px) {
  .fleet__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

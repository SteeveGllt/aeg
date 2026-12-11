<script setup lang="ts">
import { MapPin } from 'lucide-vue-next'
import { ecole } from '@/data/ecole'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="zone">
    <div class="container">
      <SectionTitle :title="ecole.zoneTitle" />
      <p class="zone__text">{{ ecole.zoneText }}</p>
      <ul class="zone__places">
        <li v-for="place in ecole.places" :key="place">
          <MapPin :size="18" aria-hidden="true" />
          {{ place }}
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.zone {
  padding: 3.25rem 0 3.75rem;
  background: var(--color-white);
}

.zone__text {
  max-width: 40rem;
  margin: 1.25rem 0 0;
}

.zone__places {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 1.15rem 0 0;
  padding: 0;
  list-style: none;
}

.zone__places li {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45rem 0.75rem;
  border-radius: 999px;
  background: var(--color-light);
  font-weight: 700;
}

.zone__places svg {
  color: var(--color-primary);
}
</style>

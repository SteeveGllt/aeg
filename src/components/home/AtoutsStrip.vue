<script setup lang="ts">
import type { FunctionalComponent } from 'vue'
import { CalendarClock, GraduationCap, HeartHandshake, MapPin, Trophy } from 'lucide-vue-next'
import { atouts } from '@/data/atouts'
import { homeCopy } from '@/data/home'
import type { AtoutIcon } from '@/types'
import SectionTitle from '@/components/ui/SectionTitle.vue'

const icons: Record<AtoutIcon, FunctionalComponent> = {
  HeartHandshake,
  GraduationCap,
  Trophy,
  CalendarClock,
  MapPin,
}
</script>

<template>
  <section v-reveal class="atouts">
    <div class="container">
      <SectionTitle :title="homeCopy.atoutsTitle" />
      <ul class="atouts__list">
        <li v-for="atout in atouts" :key="atout.id" class="atouts__item">
          <span class="atouts__icon" aria-hidden="true">
            <component :is="icons[atout.icon]" :size="26" />
          </span>
          <h3>{{ atout.title }}</h3>
          <p>{{ atout.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.atouts {
  padding: 3.25rem 0;
  background: var(--color-white);
}

.atouts__list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem 1rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

.atouts__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  margin-bottom: 0.7rem;
  border-radius: 999px;
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.atouts__item h3 {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.25rem;
  font-weight: 800;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.atouts__item p {
  margin: 0.4rem 0 0;
  font-size: 0.95rem;
}

@media (min-width: 600px) {
  .atouts__list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1100px) {
  .atouts__list {
    grid-template-columns: repeat(5, 1fr);
  }
}
</style>

<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import type { Formation } from '@/types'

defineProps<{ formation: Formation }>()
</script>

<template>
  <div class="outline">
    <dl class="facts">
      <div>
        <dt>Prérequis</dt>
        <dd>{{ formation.ageLabel }}</dd>
      </div>
      <div>
        <dt>Véhicule</dt>
        <dd>{{ formation.vehicleLabel }}</dd>
      </div>
    </dl>

    <section class="block" aria-labelledby="titre-deroule">
      <h2 id="titre-deroule">Déroulement</h2>
      <ol class="steps">
        <li v-for="(step, index) in formation.steps" :key="step.title">
          <span class="steps__index" aria-hidden="true">{{ index + 1 }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p>{{ step.text }}</p>
          </div>
        </li>
      </ol>
    </section>

    <section class="block" aria-labelledby="titre-inclus">
      <h2 id="titre-inclus">Ce qui est inclus</h2>
      <ul class="included">
        <li v-for="item in formation.included" :key="item">
          <Check :size="18" aria-hidden="true" />
          <span>{{ item }}</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.facts {
  display: grid;
  gap: 0.75rem;
  margin: 0;
}

.facts div {
  padding: 0.9rem 1rem;
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
}

.facts dt {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.facts dd {
  margin: 0.2rem 0 0;
  font-weight: 600;
}

.block h2,
.steps h3 {
  margin: 0;
  font-family: var(--font-title);
  font-weight: 800;
  font-style: italic;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.block {
  margin-top: 1.75rem;
}

.block h2 {
  font-size: 1.6rem;
}

.steps {
  margin: 0.9rem 0 0;
  padding: 0;
  list-style: none;
}

.steps li {
  display: flex;
  gap: 0.8rem;
  margin-top: 0.85rem;
}

.steps__index {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 800;
}

.steps h3 {
  font-size: 1.2rem;
}

.steps p,
.included {
  margin: 0.2rem 0 0;
}

.included {
  padding: 0;
  list-style: none;
}

.included li {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin-top: 0.55rem;
}

.included svg {
  flex: none;
  margin-top: 0.15rem;
  color: var(--color-primary);
}

@media (min-width: 640px) {
  .facts {
    grid-template-columns: 1fr 1fr;
  }
}
</style>

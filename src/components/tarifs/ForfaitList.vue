<script setup lang="ts">
import { forfaitLinks, forfaits } from '@/data/tarifs'
import { getFormationBySlug } from '@/data/formations'
import { homeCopy } from '@/data/home'

const cards = forfaits.flatMap((forfait) => {
  const formation = getFormationBySlug(forfait.formationSlug)
  return formation ? [{ forfait, formation }] : []
})
</script>

<template>
  <ul class="forfaits">
    <li v-for="card in cards" :key="card.forfait.id" class="card">
      <h2>{{ card.formation.title }}</h2>
      <p class="card__sub">{{ card.formation.subtitle }}</p>
      <p class="card__price">{{ card.forfait.priceLabel }}</p>
      <dl>
        <template v-for="line in card.forfait.lines" :key="line.label">
          <dt>{{ line.label }}</dt>
          <dd>{{ line.value }}</dd>
        </template>
      </dl>
      <p class="card__links">
        <RouterLink :to="`/formations/${card.forfait.formationSlug}`">
          {{ forfaitLinks.formation }}
        </RouterLink>
        <RouterLink :to="`/contact?formation=${card.forfait.formationSlug}`">
          {{ homeCopy.signup }}
        </RouterLink>
      </p>
    </li>
  </ul>
</template>

<style scoped>
.forfaits {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

.card {
  display: flex;
  flex-direction: column;
  padding: 1.15rem 1.15rem 1.3rem;
  border-top: 4px solid var(--color-primary);
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
}

.card h2 {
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
}

.card__price {
  margin: 0.85rem 0 0;
  font-family: var(--font-title);
  font-size: 1.55rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

dl {
  margin: 0.85rem 0 0;
}

dt {
  margin-top: 0.45rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

dd {
  margin: 0.1rem 0 0;
}

.card__links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 1rem;
  margin: 1rem 0 0;
  font-weight: 700;
}

@media (min-width: 768px) {
  .forfaits {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .forfaits {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

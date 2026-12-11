<script setup lang="ts">
import { financements, financementsTitle } from '@/data/tarifs'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section class="finance">
    <SectionTitle :title="financementsTitle" />
    <ul class="finance__list">
      <li v-for="item in financements" :key="item.id" class="finance__card">
        <p class="finance__status">{{ item.statusLabel }}</p>
        <h3>{{ item.title }}</h3>
        <p>{{ item.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.finance {
  margin-top: 3rem;
}

.finance__list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1.5rem 0 0;
  padding: 0;
  list-style: none;
}

.finance__card {
  padding: 1.15rem 1.15rem 1.3rem;
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
}

.finance__status {
  display: inline-block;
  margin: 0 0 0.7rem;
  padding: 0.15rem 0.6rem;
  border: 1px solid var(--color-dark);
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
}

.finance__card h3 {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.45rem;
  font-weight: 800;
  font-style: italic;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.finance__card p:last-child {
  margin: 0.5rem 0 0;
}

@media (min-width: 768px) {
  .finance__list {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>

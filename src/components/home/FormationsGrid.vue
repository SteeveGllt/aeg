<script setup lang="ts">
import { formations } from '@/data/formations'
import { homeCopy } from '@/data/home'
import FormationCard from '@/components/home/FormationCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section id="formations" v-reveal class="formations">
    <div class="container">
      <SectionTitle :title="homeCopy.formationsTitle" />
      <ul class="formations__grid">
        <li v-for="formation in formations" :key="formation.slug">
          <FormationCard :formation="formation" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.formations {
  padding: 3.25rem 0;
}

.formations__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 640px) {
  .formations__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .formations__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

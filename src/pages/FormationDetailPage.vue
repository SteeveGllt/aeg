<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { ChevronLeft } from 'lucide-vue-next'
import { getFormationBySlug } from '@/data/formations'
import FormationFaq from '@/components/formations/FormationFaq.vue'
import FormationOutline from '@/components/formations/FormationOutline.vue'
import FormationPriceCard from '@/components/formations/FormationPriceCard.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'

const route = useRoute()
const formation = computed(() => getFormationBySlug(String(route.params.slug ?? '')))
</script>

<template>
  <section v-if="formation" v-reveal class="page">
    <div class="container">
      <RouterLink class="back" to="/formations">
        <ChevronLeft :size="18" aria-hidden="true" />
        Toutes les formations
      </RouterLink>
      <SectionTitle :level="1" :title="formation.title" :subtitle="formation.subtitle" />
      <p class="lead">{{ formation.excerpt }}</p>
      <div class="layout">
        <FormationOutline class="outline" :formation="formation" />
        <FormationFaq :key="formation.slug" class="faq" :items="formation.faq" />
        <FormationPriceCard class="price" :formation="formation" />
      </div>
    </div>
  </section>

  <section v-else v-reveal class="page">
    <div class="container">
      <SectionTitle title="Formation introuvable" :level="1" />
      <p class="lead">Cette adresse ne correspond à aucune formation.</p>
      <p class="lead">
        <RouterLink to="/formations">Retour aux formations</RouterLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.back {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  margin-bottom: 1rem;
  color: var(--color-dark);
  font-weight: 700;
  text-decoration: none;
}

.back:hover {
  color: var(--color-primary);
}

.layout {
  display: grid;
  gap: 1.5rem;
  margin-top: 1.75rem;
}

.price {
  order: -1;
}

@media (min-width: 960px) {
  .layout {
    grid-template-columns: minmax(0, 1fr) 19rem;
    align-items: start;
  }

  .outline,
  .faq {
    grid-column: 1;
  }

  .price {
    position: sticky;
    top: calc(var(--header-height) + 1rem);
    grid-column: 2;
    grid-row: 1 / span 2;
    order: 0;
  }
}
</style>

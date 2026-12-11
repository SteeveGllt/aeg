<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { formationFilters, formations, formationsIntro } from '@/data/formations'
import type { FormationFilterId } from '@/types'
import FormationCard from '@/components/home/FormationCard.vue'
import FormationFilters from '@/components/formations/FormationFilters.vue'
import SectionTitle from '@/components/ui/SectionTitle.vue'

const route = useRoute()
const router = useRouter()

function readFilter(value: unknown): FormationFilterId {
  const raw = Array.isArray(value) ? value[0] : value
  if (raw === 'auto' || raw === 'moto' || raw === 'scooter') return raw
  return 'toutes'
}

const filter = computed({
  get: () => readFilter(route.query.categorie),
  set: (id: FormationFilterId) => {
    void router.replace({ query: id === 'toutes' ? {} : { categorie: id } })
  },
})

const visible = computed(() =>
  filter.value === 'toutes' ? formations : formations.filter((item) => item.category === filter.value),
)

const countLabel = computed(() => {
  const count = visible.value.length
  const noun = count > 1 ? 'formations' : 'formation'
  return `${count} ${noun}`
})

const activeLabel = computed(
  () => formationFilters.find((item) => item.id === filter.value)?.label ?? 'Toutes',
)
</script>

<template>
  <section v-reveal class="page">
    <div class="container">
      <SectionTitle title="Formations" :level="1" />
      <p class="lead">{{ formationsIntro }}</p>
      <FormationFilters v-model="filter" />
      <p class="count" aria-live="polite">{{ countLabel }} — {{ activeLabel }}</p>
      <ul v-if="visible.length" class="grid">
        <li v-for="formation in visible" :key="formation.slug">
          <FormationCard :formation="formation" />
        </li>
      </ul>
      <p v-else class="lead">Aucune formation dans cette catégorie.</p>
    </div>
  </section>
</template>

<style scoped>
.count {
  margin: 1rem 0 0;
  font-size: 0.95rem;
  font-weight: 600;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>

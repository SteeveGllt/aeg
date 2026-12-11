<script setup lang="ts">
import { formationFilters } from '@/data/formations'
import type { FormationFilterId } from '@/types'

defineProps<{ modelValue: FormationFilterId }>()
const emit = defineEmits<{ 'update:modelValue': [value: FormationFilterId] }>()
</script>

<template>
  <div class="filters" role="group" aria-label="Filtrer les formations">
    <button
      v-for="filter in formationFilters"
      :key="filter.id"
      type="button"
      class="filters__btn"
      :class="{ 'is-active': modelValue === filter.id }"
      :aria-pressed="modelValue === filter.id"
      @click="emit('update:modelValue', filter.id)"
    >
      {{ filter.label }}
    </button>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.filters__btn {
  min-height: 44px;
  padding: 0.4rem 0.95rem;
  border: 2px solid rgba(58, 58, 60, 0.16);
  border-radius: 999px;
  background: var(--color-white);
  color: var(--color-dark);
  font-weight: 700;
  cursor: pointer;
}

.filters__btn.is-active {
  border-color: var(--color-primary);
  background: var(--color-primary);
  color: var(--color-white);
}

.filters__btn.is-active:focus-visible {
  outline-color: var(--color-dark);
}
</style>

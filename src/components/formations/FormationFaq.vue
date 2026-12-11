<script setup lang="ts">
import { ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import type { FaqItem } from '@/types'

defineProps<{ items: readonly FaqItem[] }>()

const open = ref<number | null>(null)

function toggle(index: number) {
  open.value = open.value === index ? null : index
}
</script>

<template>
  <section class="faq" aria-labelledby="titre-faq">
    <h2 id="titre-faq" class="faq__title">Questions fréquentes</h2>
    <div v-for="(item, index) in items" :key="item.question" class="faq__item">
      <h3 class="faq__question">
        <button
          :id="`faq-q-${index}`"
          type="button"
          class="faq__btn"
          :aria-expanded="open === index"
          :aria-controls="`faq-a-${index}`"
          @click="toggle(index)"
        >
          <span>{{ item.question }}</span>
          <ChevronDown :size="20" aria-hidden="true" :class="{ 'is-open': open === index }" />
        </button>
      </h3>
      <div
        :id="`faq-a-${index}`"
        class="faq__answer"
        role="region"
        :aria-labelledby="`faq-q-${index}`"
        :hidden="open !== index"
      >
        <p>{{ item.answer }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq__title {
  margin: 0 0 0.75rem;
  font-family: var(--font-title);
  font-size: 1.6rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}

.faq__item {
  border-bottom: 1px solid rgba(58, 58, 60, 0.12);
}

.faq__question {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
}

.faq__btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  min-height: 48px;
  padding: 0.75rem 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.faq__btn svg {
  flex: none;
  transition: transform 0.2s ease;
}

.faq__btn svg.is-open {
  transform: rotate(180deg);
}

.faq__answer p {
  margin: 0 0 0.9rem;
}
</style>

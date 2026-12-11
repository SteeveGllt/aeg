<script setup lang="ts">
import { mentionsIntro, mentionsSections } from '@/data/mentions'
import SectionTitle from '@/components/ui/SectionTitle.vue'
</script>

<template>
  <section v-reveal class="page">
    <div class="container legal">
      <SectionTitle title="Mentions légales" :level="1" />
      <p class="lead">{{ mentionsIntro }}</p>
      <article v-for="section in mentionsSections" :key="section.id">
        <h2>{{ section.title }}</h2>
        <p v-for="(paragraph, index) in section.paragraphs" :key="`${section.id}-${index}`">
          <template v-for="(piece, pieceIndex) in paragraph" :key="pieceIndex"><a v-if="piece.href" :href="piece.href" :target="piece.external ? '_blank' : undefined" :rel="piece.external ? 'noopener noreferrer' : undefined">{{ piece.text }}<span v-if="piece.external" class="sr-only"> (nouvelle fenêtre)</span></a><template v-else>{{ piece.text }}</template></template>
        </p>
      </article>
    </div>
  </section>
</template>

<style scoped>
.legal {
  max-width: 46rem;
}

.legal article {
  margin-top: 2rem;
}

.legal h2 {
  margin: 0;
  font-family: var(--font-title);
  font-size: 1.7rem;
  font-weight: 800;
  font-style: italic;
  letter-spacing: 0.03em;
  line-height: 0.95;
  text-transform: uppercase;
}

.legal p {
  margin: 0.75rem 0 0;
}
</style>

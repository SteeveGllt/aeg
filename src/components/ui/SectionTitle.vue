<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    subtitle?: string
    level?: 1 | 2
    /** `on-dark` éclaircit le sous-titre, pour un fond photo. */
    tone?: 'on-light' | 'on-dark'
  }>(),
  { level: 2, tone: 'on-light' },
)
</script>

<template>
  <div class="section-title" :class="{ 'section-title--on-dark': tone === 'on-dark' }">
    <component :is="level === 1 ? 'h1' : 'h2'" class="section-title__banner">
      <span>{{ title }}</span>
    </component>
    <p v-if="subtitle" class="section-title__sub">{{ subtitle }}</p>
  </div>
</template>

<style scoped>
.section-title__banner {
  display: inline-block;
  max-width: 100%;
  margin: 0;
  padding: 0.45em 1.15em 0.4em;
  background: var(--color-primary);
  color: var(--color-white);
  font-family: var(--font-title);
  font-weight: 800;
  font-style: italic;
  font-size: clamp(1.7rem, 4.6vw, 2.8rem);
  line-height: 0.95;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  transform: skewX(-8deg);
  box-shadow: 7px 7px 0 rgba(58, 58, 60, 0.14);
}

.section-title__banner span {
  display: inline-block;
  max-width: 16em;
  transform: skewX(8deg);
}

.section-title__sub {
  margin: 1rem 0 0;
  max-width: 36rem;
  font-size: 1.125rem;
  font-weight: 500;
}

.section-title--on-dark .section-title__sub {
  color: var(--color-white);
}
</style>

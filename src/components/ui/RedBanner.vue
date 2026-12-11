<script setup lang="ts">
withDefaults(
  defineProps<{
    /** Balise sémantique du bandeau. */
    as?: 'div' | 'section' | 'aside'
  }>(),
  { as: 'div' },
)
</script>

<template>
  <component :is="as" v-reveal class="red-banner">
    <div class="red-banner__shape" aria-hidden="true" />
    <div class="red-banner__content">
      <slot />
    </div>
  </component>
</template>

<style scoped>
.red-banner {
  position: relative;
  isolation: isolate;
  color: var(--color-white);
  padding: 1.75rem 0;
  overflow: hidden;
}

.red-banner__shape {
  position: absolute;
  z-index: -1;
  inset: 0.4rem 0;
  background: var(--color-primary);
  transform: skewY(-2deg);
}

.red-banner__content {
  width: min(var(--container), calc(100% - 2rem));
  margin-inline: auto;
}

.red-banner :deep(h2),
.red-banner :deep(p) {
  margin: 0;
}

.red-banner :deep(h2) {
  font-family: var(--font-title);
  font-weight: 800;
  font-style: italic;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  letter-spacing: 0.03em;
  text-transform: uppercase;
  line-height: 0.95;
}
</style>

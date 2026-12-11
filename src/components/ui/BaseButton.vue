<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'dark' | 'outline' | 'ghost' | 'white'
    to?: string
    href?: string
    type?: 'button' | 'submit' | 'reset'
    /** Forme oblique, comme les bandeaux de l’affiche. */
    skew?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    type: 'button',
    skew: false,
    block: false,
  },
)

const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))

/** N’envoie `href` que sur une ancre : sur RouterLink il effaçait le lien généré. */
const bindAttrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href }
  return { type: props.type }
})
</script>

<template>
  <component
    :is="tag"
    class="btn"
    :class="[`btn--${variant}`, { 'btn--skew': skew, 'btn--block': block }]"
    v-bind="bindAttrs"
  >
    <span class="btn__inner">
      <slot />
    </span>
  </component>
</template>

<style scoped>
.btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0.55rem 1.05rem;
  border: 2px solid transparent;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}

.btn--block {
  width: 100%;
}

.btn--skew {
  transform: skewX(-8deg);
}

.btn--skew .btn__inner {
  transform: skewX(8deg);
}

.btn__inner {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
}

.btn--primary {
  background: var(--color-primary);
  color: var(--color-white);
}

.btn--primary:hover {
  background: var(--color-primary-dark);
  color: var(--color-white);
}

.btn--dark {
  background: var(--color-dark);
  color: var(--color-white);
}

.btn--dark:hover {
  background: var(--color-dark-900);
  color: var(--color-white);
}

.btn--outline {
  background: transparent;
  color: var(--color-primary);
  border-color: var(--color-primary);
}

.btn--outline:hover {
  background: var(--color-primary);
  color: var(--color-white);
}

.btn--ghost {
  background: transparent;
  color: var(--color-dark);
}

.btn--ghost:hover {
  color: var(--color-primary);
}

.btn--white {
  background: var(--color-white);
  color: var(--color-dark);
}

.btn--white:hover {
  background: var(--color-light);
  color: var(--color-primary);
}

.btn:disabled {
  opacity: 0.6;
  cursor: wait;
}
</style>

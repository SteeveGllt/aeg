<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { NavItem } from '@/types'

const props = defineProps<{ item: NavItem }>()
const emit = defineEmits<{ navigate: [] }>()
const route = useRoute()

/** « Formations » reste actif sur la fiche `/formations/:slug`. */
const active = computed(() => {
  if (props.item.to === '/') return route.path === '/'
  return route.path === props.item.to || route.path.startsWith(`${props.item.to}/`)
})

function onClick(event: MouseEvent, navigate: (e?: MouseEvent) => unknown) {
  const modified =
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0
  void navigate(event)
  if (!modified) emit('navigate')
}
</script>

<template>
  <RouterLink v-slot="{ href, navigate }" :to="item.to" custom>
    <a
      :href="href"
      class="nav-link"
      :class="{ 'is-active': active }"
      :aria-current="active ? 'page' : undefined"
      @click="onClick($event, navigate)"
    >
      {{ item.label }}
    </a>
  </RouterLink>
</template>

<style scoped>
.nav-link {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--nav-active, var(--color-primary));
}
</style>

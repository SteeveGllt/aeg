<script setup lang="ts">
import { Facebook, Instagram } from 'lucide-vue-next'
import type { SocialLink } from '@/types'

withDefaults(
  defineProps<{
    name: SocialLink['id']
    size?: number
  }>(),
  { size: 18 },
)
</script>

<template>
  <Facebook v-if="name === 'facebook'" :size="size" aria-hidden="true" />
  <Instagram v-else-if="name === 'instagram'" :size="size" aria-hidden="true" />
  <!-- Lucide ne fournit pas TikTok : glyphe local, même gabarit 24. -->
  <svg
    v-else
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.77 1.52V6.76a4.85 4.85 0 0 1-1-.07z"
    />
  </svg>
</template>

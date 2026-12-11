<script setup lang="ts">
import { site } from '@/data/site'
import SocialIcon from '@/components/ui/SocialIcon.vue'

withDefaults(
  defineProps<{
    tone?: 'on-dark' | 'on-light'
  }>(),
  { tone: 'on-dark' },
)
</script>

<template>
  <ul class="socials" :class="`socials--${tone}`" aria-label="Réseaux sociaux">
    <li v-for="social in site.socials" :key="social.id">
      <a
        v-if="social.href"
        class="socials__link"
        :href="social.href"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="social.label"
      >
        <SocialIcon :name="social.id" />
      </a>
      <span
        v-else
        class="socials__link socials__link--soon"
        role="img"
        :aria-label="`${social.label}, lien à venir`"
        :title="`${social.label} : URL à renseigner`"
      >
        <SocialIcon :name="social.id" />
      </span>
    </li>
  </ul>
</template>

<style scoped>
.socials {
  display: flex;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.socials__link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  text-decoration: none;
}

.socials--on-dark .socials__link {
  color: var(--color-white);
}

.socials--on-light .socials__link {
  color: var(--color-dark);
}

.socials--on-dark .socials__link:hover {
  background: rgba(255, 255, 255, 0.14);
  color: var(--color-white);
}

.socials--on-light .socials__link:hover {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.socials__link--soon {
  opacity: 0.72;
}
</style>

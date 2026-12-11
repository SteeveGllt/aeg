<script setup lang="ts">
import { Clock, MapPin, Phone } from 'lucide-vue-next'
import { contactCopy, schoolMapEmbedUrl, schoolMapPageUrl } from '@/data/contact'
import { site } from '@/data/site'
</script>

<template>
  <aside class="aside" :aria-label="contactCopy.asideTitle">
    <h2>{{ contactCopy.asideTitle }}</h2>
    <p class="aside__line">
      <MapPin :size="18" aria-hidden="true" />
      <span>{{ site.address }}</span>
    </p>
    <p class="aside__line">
      <Phone :size="18" aria-hidden="true" />
      <a :href="site.phoneHref">{{ site.phoneDisplay }}</a>
    </p>
    <p class="aside__line">
      <Clock :size="18" aria-hidden="true" />
      <span>
        <span class="aside__label">{{ contactCopy.hoursLabel }}</span>
        {{ site.hours }}
      </span>
    </p>
    <h3 class="aside__map-title">{{ contactCopy.mapLabel }}</h3>
    <iframe
      class="aside__map"
      :title="`${contactCopy.mapLabel} : ${site.address}`"
      :src="schoolMapEmbedUrl()"
      loading="lazy"
    />
    <p class="aside__credit">
      <a :href="schoolMapPageUrl()" target="_blank" rel="noopener noreferrer">
        {{ contactCopy.mapOpen }}
        <span class="sr-only"> (nouvelle fenêtre)</span>
      </a>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        {{ contactCopy.mapCredit }}
        <span class="sr-only"> (nouvelle fenêtre)</span>
      </a>
    </p>
  </aside>
</template>

<style scoped>
.aside {
  padding: 1.25rem 1.15rem 1.35rem;
  border-radius: var(--radius);
  background: var(--color-white);
  box-shadow: var(--shadow);
}

.aside h2,
.aside__map-title {
  margin: 0;
  font-family: var(--font-title);
  font-weight: 800;
  font-style: italic;
  letter-spacing: 0.03em;
  line-height: 0.95;
  text-transform: uppercase;
}

.aside h2 {
  font-size: 1.7rem;
}

.aside__map-title {
  margin-top: 1.35rem;
  font-size: 1.35rem;
}

.aside__line {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 0.85rem 0 0;
}

.aside__line svg {
  flex: none;
  margin-top: 0.15rem;
  color: var(--color-primary);
}

.aside__label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.aside__line a {
  color: var(--color-dark);
  font-weight: 700;
  text-decoration: none;
}

.aside__line a:hover {
  color: var(--color-primary);
}

.aside__map {
  width: 100%;
  height: 280px;
  margin-top: 0.85rem;
  border: 0;
  border-radius: 10px;
}

.aside__credit {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin: 0.55rem 0 0;
  font-size: 0.85rem;
}
</style>

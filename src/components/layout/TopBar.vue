<script setup lang="ts">
import { site } from '@/data/site'
import SocialLinks from '@/components/layout/SocialLinks.vue'
</script>

<template>
  <div class="topbar">
    <div class="container topbar__inner">
      <p class="topbar__slogan">{{ site.slogan }}</p>
      <div class="topbar__social">
        <SocialLinks />
      </div>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  background: var(--color-dark);
  color: var(--color-white);
}

.topbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 36px;
}

.topbar__slogan {
  margin: 0;
  overflow: hidden;
  font-size: 0.8125rem;
  font-weight: 600;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.topbar__social {
  display: none;
}

@media (min-width: 768px) {
  .topbar__social {
    display: block;
  }
}
</style>

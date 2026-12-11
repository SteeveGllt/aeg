<script setup lang="ts">
import TopBar from '@/components/layout/TopBar.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import { useSiteHead } from '@/composables/useSiteHead'

useSiteHead()
</script>

<template>
  <div class="app">
    <a class="skip" href="#contenu">Aller au contenu</a>
    <TopBar />
    <AppHeader />
    <main id="contenu" tabindex="-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1;
  background: var(--color-light);
}

main:focus {
  outline: none;
}

.skip {
  position: fixed;
  top: 0.75rem;
  left: 0.75rem;
  z-index: 100;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  background: var(--color-primary);
  color: var(--color-white);
  font-weight: 700;
  text-decoration: none;
  transform: translateY(-160%);
}

.skip:focus {
  transform: none;
}
</style>

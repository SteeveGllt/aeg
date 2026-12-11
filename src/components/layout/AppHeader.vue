<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu, Phone, X } from 'lucide-vue-next'
import { site } from '@/data/site'
import logoUrl from '@/assets/images/logo.png'
import BaseButton from '@/components/ui/BaseButton.vue'
import MobileMenu from '@/components/layout/MobileMenu.vue'
import NavLink from '@/components/layout/NavLink.vue'

const route = useRoute()
const menuOpen = ref(false)
const elevated = ref(false)
const burger = ref<HTMLButtonElement | null>(null)

function onScroll() {
  elevated.value = window.scrollY > 4
}

function onResize() {
  if (window.innerWidth >= 1024) menuOpen.value = false
}

function closeMenu() {
  menuOpen.value = false
  // Après le retrait de `inert`, sinon le focus est ignoré.
  void nextTick(() => burger.value?.focus())
}

watch(
  () => route.path,
  () => {
    menuOpen.value = false
  },
)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
})
</script>

<template>
  <header class="header" :class="{ 'is-elevated': elevated }">
    <div class="container header__inner">
      <RouterLink
        to="/"
        class="brand"
        :aria-label="`${site.name} — Accueil`"
        active-class=""
        exact-active-class=""
      >
        <img class="brand__logo" :src="logoUrl" alt="" width="55" height="52" />
        <span class="brand__name" aria-hidden="true">
          <span v-for="line in site.wordmark" :key="line">{{ line }}</span>
        </span>
      </RouterLink>

      <nav class="nav" aria-label="Navigation principale">
        <ul>
          <li v-for="item in site.nav" :key="item.to">
            <NavLink :item="item" />
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <BaseButton
          class="header__phone"
          :href="site.phoneHref"
          skew
          :aria-label="`Appeler le ${site.phoneDisplay}`"
        >
          <Phone :size="18" aria-hidden="true" />
          <span class="header__phone-label">{{ site.phoneDisplay }}</span>
        </BaseButton>

        <button
          ref="burger"
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="menu-mobile"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <Menu v-if="!menuOpen" :size="24" aria-hidden="true" />
          <X v-else :size="24" aria-hidden="true" />
        </button>
      </div>
    </div>

    <MobileMenu :open="menuOpen" @close="closeMenu" />
  </header>
</template>

<style scoped src="./AppHeader.css"></style>

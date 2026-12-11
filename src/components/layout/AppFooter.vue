<script setup lang="ts">
import { site } from '@/data/site'
import logoUrl from '@/assets/images/logo.png'
import NavLink from '@/components/layout/NavLink.vue'
import SocialLinks from '@/components/layout/SocialLinks.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div>
        <RouterLink to="/" class="footer__home" active-class="" exact-active-class="">
          <img class="footer__logo" :src="logoUrl" alt="" width="64" height="60" />
          <span class="footer__name">{{ site.name }}</span>
        </RouterLink>
        <p class="footer__slogan">{{ site.slogan }}</p>
      </div>

      <nav class="footer__nav" aria-label="Pied de page">
        <p class="footer__heading">Navigation</p>
        <ul>
          <li v-for="item in site.nav" :key="item.to">
            <NavLink :item="item" />
          </li>
        </ul>
      </nav>

      <div>
        <p class="footer__heading">Contact</p>
        <p class="footer__phone">
          <a :href="site.phoneHref">{{ site.phoneDisplay }}</a>
        </p>
        <p>{{ site.area }}</p>
        <p>{{ site.address }}</p>
        <SocialLinks class="footer__social" />
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} {{ site.name }}</p>
      <RouterLink to="/mentions-legales">Mentions légales</RouterLink>
    </div>
  </footer>
</template>

<style scoped src="./AppFooter.css"></style>

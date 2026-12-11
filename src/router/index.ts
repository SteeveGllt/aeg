import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'accueil',
    component: HomePage,
    meta: { title: 'Accueil' },
  },
  {
    path: '/formations',
    name: 'formations',
    component: () => import('@/pages/FormationsPage.vue'),
    meta: { title: 'Formations' },
  },
  {
    path: '/formations/:slug',
    name: 'formation-detail',
    component: () => import('@/pages/FormationDetailPage.vue'),
    meta: { title: 'Formation' },
  },
  {
    path: '/ecole',
    name: 'ecole',
    component: () => import('@/pages/EcolePage.vue'),
    meta: { title: "L'école" },
  },
  {
    path: '/tarifs',
    name: 'tarifs',
    component: () => import('@/pages/TarifsPage.vue'),
    meta: { title: 'Tarifs' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: { title: 'Contact' },
  },
  {
    path: '/mentions-legales',
    name: 'mentions-legales',
    component: () => import('@/pages/MentionsLegalesPage.vue'),
    meta: { title: 'Mentions légales' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFound.vue'),
    meta: { title: 'Page introuvable' },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior() {
    return { top: 0, left: 0 }
  },
})

router.afterEach((_to, from) => {
  if (!from.name) return
  void nextTick(() => {
    document.getElementById('contenu')?.focus({ preventScroll: true })
  })
})

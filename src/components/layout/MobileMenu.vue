<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, useTemplateRef, watch } from 'vue'
import { Phone, X } from 'lucide-vue-next'
import { site } from '@/data/site'
import logoUrl from '@/assets/images/logo.png'
import BaseButton from '@/components/ui/BaseButton.vue'
import NavLink from '@/components/layout/NavLink.vue'
import SocialLinks from '@/components/layout/SocialLinks.vue'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()

const closeButton = useTemplateRef<HTMLButtonElement>('closeButton')
const panel = useTemplateRef<HTMLElement>('panel')

function setPageInert(inert: boolean) {
  document.querySelector('.app')?.toggleAttribute('inert', inert)
  document.body.classList.toggle('menu-open', inert)
}

function onKeydown(event: KeyboardEvent) {
  if (!props.open) return
  if (event.key === 'Escape') {
    event.preventDefault()
    emit('close')
    return
  }
  if (event.key !== 'Tab' || !panel.value) return

  const focusable = panel.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
  const first = focusable[0]
  const last = focusable[focusable.length - 1]
  if (!first || !last) return

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(
  () => props.open,
  async (open) => {
    setPageInert(open)
    if (!open) return
    await nextTick()
    closeButton.value?.focus()
  },
  { flush: 'sync' },
)

onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  document.removeEventListener('keydown', onKeydown)
  setPageInert(false)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="drawer">
      <div
        v-if="open"
        id="menu-mobile"
        class="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
      >
        <div class="menu__backdrop" @click="emit('close')" />
        <div ref="panel" class="menu__panel">
          <div class="menu__head">
            <img class="menu__logo" :src="logoUrl" alt="" width="44" height="42" />
            <button
              ref="closeButton"
              type="button"
              class="menu__close"
              aria-label="Fermer le menu"
              @click="emit('close')"
            >
              <X :size="22" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Navigation mobile">
            <ul class="menu__nav">
              <li v-for="item in site.nav" :key="item.to">
                <NavLink class="menu__link" :item="item" @navigate="emit('close')" />
              </li>
            </ul>
          </nav>

          <BaseButton
            class="menu__call"
            :href="site.phoneHref"
            skew
            block
            :aria-label="`Appeler le ${site.phoneDisplay}`"
          >
            <Phone :size="18" aria-hidden="true" />
            {{ site.phoneDisplay }}
          </BaseButton>

          <SocialLinks class="menu__social" tone="on-light" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped src="./MobileMenu.css"></style>

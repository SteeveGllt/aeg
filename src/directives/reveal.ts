import type { Directive } from 'vue'

const observers = new WeakMap<HTMLElement, IntersectionObserver>()

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function inView(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  return rect.top < window.innerHeight * 0.92 && rect.bottom > 0
}

/** Ajoute une apparition légère quand le bloc entre dans l’écran. */
export const reveal: Directive<HTMLElement> = {
  mounted(el) {
    if (prefersReducedMotion()) return
    el.classList.add('reveal')
    if (inView(el)) {
      el.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      el.classList.add('is-visible')
      observer.disconnect()
      observers.delete(el)
    })
    observers.set(el, observer)
    observer.observe(el)
  },
  unmounted(el) {
    observers.get(el)?.disconnect()
    observers.delete(el)
  },
}

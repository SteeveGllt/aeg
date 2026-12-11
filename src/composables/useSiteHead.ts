import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead, useSeoMeta } from '@unhead/vue'
import heroUrl from '@/assets/images/hero-gray.webp'
import { getFormationBySlug } from '@/data/formations'
import { heroPhoto } from '@/data/media'
import { pageDescriptions } from '@/data/seo'
import { site } from '@/data/site'

function absolute(path: string) {
  return new URL(path, window.location.origin).href
}

/** Titre, Open Graph et fiche schema.org DrivingSchool. */
export function useSiteHead() {
  const route = useRoute()
  const image = absolute(heroUrl)
  const homeUrl = absolute('/')

  const seo = computed(() => {
    if (route.name === 'accueil') {
      return {
        title: `${site.name} — ${site.tagline}`,
        description: pageDescriptions.accueil,
        robots: 'index, follow',
      }
    }
    if (route.name === 'formation-detail') {
      const formation = getFormationBySlug(String(route.params.slug ?? ''))
      if (!formation) {
        return {
          title: `Formation introuvable | ${site.name}`,
          description: pageDescriptions.formationMissing,
          robots: 'noindex',
        }
      }
      return {
        title: `${formation.title} — ${formation.subtitle} | ${site.name}`,
        description: formation.excerpt,
        robots: 'index, follow',
      }
    }
    const name = String(route.name ?? '')
    const known = name in pageDescriptions ? pageDescriptions[name as keyof typeof pageDescriptions] : undefined
    return {
      title: `${route.meta.title} | ${site.name}`,
      description: known ?? pageDescriptions.accueil,
      robots: route.name === 'not-found' ? 'noindex' : 'index, follow',
    }
  })

  const schema = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'DrivingSchool',
    name: site.name,
    description: pageDescriptions.accueil,
    telephone: '+33384652745',
    url: homeUrl,
    image,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.streetAddress,
      postalCode: site.postalCode,
      addressLocality: site.city,
      addressCountry: 'FR',
    },
    areaServed: site.area,
  })

  useHead(
    computed(() => ({
      title: seo.value.title,
      link: [{ rel: 'canonical', href: absolute(route.path) }],
      script: [
        {
          key: 'driving-school',
          type: 'application/ld+json',
          textContent: schema,
        },
      ],
    })),
  )

  useSeoMeta({
    description: computed(() => seo.value.description),
    robots: computed(() => seo.value.robots),
    ogTitle: computed(() => seo.value.title),
    ogDescription: computed(() => seo.value.description),
    ogType: 'website',
    ogLocale: 'fr_FR',
    ogSiteName: site.name,
    ogUrl: computed(() => absolute(route.path)),
    ogImage: image,
    ogImageAlt: heroPhoto.alt,
    twitterCard: 'summary_large_image',
  })
}

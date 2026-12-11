import type { SiteInfo, SocialLink } from '@/types'

/**
 * Identité du site. Horaires et URL de réseaux restent à compléter ici :
 * les composants lisent cet objet, ils ne contiennent pas ces valeurs.
 */
export const site = {
  name: 'Auto École Grayloise',
  slogan: 'Votre réussite, notre priorité !',
  tagline: 'Formez-vous aujourd\'hui, roulez demain !',
  wordmark: ['Auto École', 'Grayloise'],
  phoneDisplay: '03 84 65 27 45',
  phoneHref: 'tel:+33384652745',
  city: 'Gray',
  area: 'Gray et alentours',
  address: '78 Grande Rue, 70100 Gray',
  streetAddress: '78 Grande Rue',
  postalCode: '70100',
  hours: '[À DÉFINIR]',
  socials: [
    { id: 'facebook', label: 'Facebook', href: '' },
    { id: 'instagram', label: 'Instagram', href: '' },
    { id: 'tiktok', label: 'TikTok', href: '' },
  ] satisfies SocialLink[],
  nav: [
    { label: 'Accueil', to: '/' },
    { label: 'Formations', to: '/formations' },
    { label: "L'école", to: '/ecole' },
    { label: 'Tarifs', to: '/tarifs' },
    { label: 'Contact', to: '/contact' },
  ],
} satisfies SiteInfo

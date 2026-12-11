import type { Financement, Forfait } from '@/types'
import { formations, PRICE_LABEL } from '@/data/formations'

export const tarifsIntro =
  'Un forfait par formation. Les montants et le volume d’heures restent à préciser.'

export const financementsTitle = 'Financements'

export const forfaitLinks = {
  formation: 'Voir la fiche',
}

/**
 * Un forfait par formation, sans montant ni volume d’heures.
 * Les lignes entre crochets sont à remplacer par l’école.
 */
export const forfaits: readonly Forfait[] = formations.map((formation) => ({
  id: `forfait-${formation.slug}`,
  formationSlug: formation.slug,
  priceLabel: PRICE_LABEL,
  lines: [
    { label: 'Volume d’heures', value: '[À DÉFINIR]' },
    { label: 'Détail des prestations', value: '[À DÉFINIR]' },
  ],
}))

/** Dispositifs cités par le brief, non confirmés pour cette école. */
export const financements: readonly Financement[] = [
  {
    id: 'cpf',
    title: 'Compte personnel de formation (CPF)',
    text: 'Une prise en charge par le CPF est peut-être possible. L’éligibilité de nos formations reste à confirmer.',
    statusLabel: 'À confirmer',
  },
  {
    id: 'permis-1-euro',
    title: 'Permis à 1 € par jour',
    text: 'Ce prêt à taux zéro peut concerner certains élèves. Sa disponibilité à l’auto-école est à confirmer.',
    statusLabel: 'À confirmer',
  },
]

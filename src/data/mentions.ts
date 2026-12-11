import type { LegalSection } from '@/types'
import { heroPhoto } from '@/data/media'
import { site } from '@/data/site'

export const mentionsIntro =
  'Ces informations décrivent l’éditeur du site et l’usage des données du formulaire. Les champs entre crochets restent à compléter.'

export const mentionsSections: readonly LegalSection[] = [
  {
    id: 'editeur',
    title: 'Éditeur',
    paragraphs: [
      [{ text: `Le site est édité par ${site.name}, [FORME JURIDIQUE À DÉFINIR].` }],
      [{ text: `Siège : ${site.address}.` }],
      [
        { text: 'Téléphone : ' },
        { text: site.phoneDisplay, href: site.phoneHref },
        { text: '.' },
      ],
      [{ text: 'E-mail : [E-MAIL À DÉFINIR].' }],
      [{ text: 'SIRET : [À DÉFINIR].' }],
      [{ text: 'Directeur de la publication : [NOM À DÉFINIR].' }],
    ],
  },
  {
    id: 'hebergeur',
    title: 'Hébergement',
    paragraphs: [
      [
        {
          text: 'Le nom et l’adresse de l’hébergeur seront indiqués ici : [HÉBERGEUR À DÉFINIR], [ADRESSE DE L’HÉBERGEUR À DÉFINIR].',
        },
      ],
    ],
  },
  {
    id: 'propriete',
    title: 'Propriété intellectuelle',
    paragraphs: [
      [
        {
          text: `Les textes, le logo et la mise en page sont la propriété de l’${site.name}, sauf mention contraire. Toute reproduction non autorisée est interdite.`,
        },
      ],
    ],
  },
  {
    id: 'photo',
    title: 'Crédit photographique',
    paragraphs: [
      [
        { text: `La photo d’accueil (« ${heroPhoto.alt} ») est de ` },
        { text: heroPhoto.author, href: heroPhoto.authorUrl, external: true },
        { text: ', diffusée sous licence ' },
        { text: heroPhoto.license, href: heroPhoto.licenseUrl, external: true },
        { text: `. Elle a été ${heroPhoto.modification}. Source : ` },
        { text: 'Wikimedia Commons', href: heroPhoto.sourceUrl, external: true },
        { text: '.' },
      ],
    ],
  },
  {
    id: 'donnees',
    title: 'Données personnelles',
    paragraphs: [
      [
        {
          text: 'Le formulaire de contact demande le nom, le prénom, le téléphone, l’e-mail, la formation souhaitée et un message, pour répondre à une demande d’information ou d’inscription.',
        },
      ],
      [
        {
          text: 'L’envoi par e-mail n’est pas encore activé : le message est préparé dans le navigateur et n’est pas transmis à un serveur.',
        },
      ],
      [
        {
          text: `Pour accéder à vos informations, les rectifier ou les effacer, appelez le ${site.phoneDisplay}. Vous pouvez aussi saisir la `,
        },
        { text: 'CNIL', href: 'https://www.cnil.fr', external: true },
        { text: '.' },
      ],
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies et polices',
    paragraphs: [
      [
        {
          text: 'Le site ne dépose pas de cookie publicitaire ni de mesure d’audience. Les polices sont hébergées avec le site.',
        },
      ],
    ],
  },
]

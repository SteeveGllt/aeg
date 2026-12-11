/** Textes de la page contact. Les coordonnées restent dans `site`. */
export const contactCopy = {
  lead: 'Pour une inscription ou une question, appelez l’auto-école ou laissez un message.',
  formTitle: 'Votre message',
  asideTitle: 'Coordonnées',
  hoursLabel: 'Horaires',
  mapLabel: 'Plan',
  mapCredit: '© OpenStreetMap',
  mapOpen: 'Ouvrir dans OpenStreetMap',
  formationPlaceholder: 'Choisir une formation',
  consent:
    'J’accepte que ces informations soient utilisées uniquement pour répondre à ma demande.',
  mentions: 'Mentions légales',
  submit: 'Envoyer',
  sending: 'Envoi…',
  success:
    'Message préparé. L’envoi par e-mail n’est pas encore activé : le contenu est visible dans la console du navigateur.',
  failure: 'L’envoi n’a pas abouti. Réessayez, ou appelez l’auto-école.',
}

/**
 * Point issu de la Base Adresse Nationale pour « 78 Grande Rue, 70100 Gray ».
 * Le cadre sert à l’iframe OpenStreetMap.
 */
export const schoolMap = {
  lat: 47.446876,
  lon: 5.589635,
  bbox: [5.581635, 47.441876, 5.597635, 47.451876] as const,
}

export function schoolMapEmbedUrl(): string {
  const [minLon, minLat, maxLon, maxLat] = schoolMap.bbox
  const params = new URLSearchParams({
    bbox: `${minLon},${minLat},${maxLon},${maxLat}`,
    layer: 'mapnik',
    marker: `${schoolMap.lat},${schoolMap.lon}`,
  })
  return `https://www.openstreetmap.org/export/embed.html?${params}`
}

export function schoolMapPageUrl(): string {
  const { lat, lon } = schoolMap
  return `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=18/${lat}/${lon}`
}

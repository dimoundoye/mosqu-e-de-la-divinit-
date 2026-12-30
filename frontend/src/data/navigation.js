// Navigation du site : libellé (texte source FR, traduit par t()) + destination.

// Uniquement les pages : les ancres vers les sections de l'accueil restent dans le pied de page.
export const NAV_LINKS = [
  ['Accueil', '/'],
  ['Rénovation', '/renovation'],
  ['Patrimoine', '/patrimoine'],
  ['Boutique', '/boutique'],
]

// Toutes les routes connues (le reste mène à la page 404)
const KNOWN_PATHS = ['/', '/boutique', '/renovation', '/patrimoine', '/dons']

// Pages dont le haut est sombre : la navigation y passe en texte clair tant qu'on est en haut.
export function hasDarkHero(pathname) {
  return pathname === '/' || pathname === '/dons' || !KNOWN_PATHS.includes(pathname)
}

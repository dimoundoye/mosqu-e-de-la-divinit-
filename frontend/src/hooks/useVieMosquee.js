import { useEffect, useState } from 'react'
import { chargerVieMosquee } from '../service/api'

/**
 * Horaires de prière et événements gérés depuis le dashboard.
 *
 * Renvoie null tant que l'API n'a pas répondu, ou si elle est injoignable :
 * les sections gardent alors le contenu écrit dans le code, si bien que la
 * page ne s'affiche jamais vide.
 */
export function useVieMosquee() {
  const [donnees, setDonnees] = useState(null)

  useEffect(() => {
    let annule = false
    chargerVieMosquee()
      .then((d) => {
        if (!annule) setDonnees(d || null)
      })
      .catch(() => {
        // Silencieux : le contenu de repli reste affiché.
      })
    return () => {
      annule = true
    }
  }, [])

  return donnees
}

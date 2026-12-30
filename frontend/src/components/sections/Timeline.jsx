import LineReveal from '../ui/LineReveal'
import Pattern from '../ui/Pattern'
import Reveal from '../ui/Reveal'
import Motif from '../ui/Motif'
import { cx } from '../../utils/helpers'
import { useT } from '../../utils/useT'
import s from './Timeline.module.css'

// TIMELINE — « Le Fil du Temps » : toute la chronologie d'un seul regard.
// Titre au-dessus, puis les sept dates en grille (quatre colonnes sur grand écran).
const STEPS = [
  ['1973', 'La révélation en songe', 'Dans la nuit du 28 au 29 juin, Sangabi voit une maquette lumineuse descendre du ciel. Une voix le conduit jusqu’à la baie de Ouakam. Sur la porte de droite : ALLAHOU AKBAR en lettres d’or. Il dessine. Il attend.'],
  ['1977', 'Premier appel public à Ouakam', 'Sangabi sort du silence. Il transmet le message, Jub, Ragal Yàlla, Sellal, et appelle les hommes à revenir vers Dieu. La communauté Naby Allah prend forme.'],
  ['1979', 'Reconnaissance du site', 'Sangabi confirme l’emplacement exact selon les révélations. Le 31 décembre 1979, la première manifestation a lieu sur le site.'],
  ['1992', 'Pose de la première pierre', '29 janvier 1992. Sangabi pose lui-même la première cotisation. « Dieu qui m’a demandé de construire nous donnera les moyens. » Les travaux débutent le 20 mai.'],
  ['1992–1997', 'L’épopée de la construction', 'Sans machines. Toute une communauté au travail. La coupole suspendue de 80 tonnes en béton armé, une prouesse architecturale réalisée à mains nues.'],
  ['1997', 'Inauguration', 'La Mosquée de la Divinité ouvre ses portes le 1er octobre. L’invité d’honneur devait être El Hadji Abdou Aziz Sy, Khalife Général des Tidianes. Son fils Mame Alpha Sy honore la cérémonie.'],
  ['2007', 'Disparition de Sangabi', 'Le 12 mars 2007, Sangabi est rappelé à Dieu. Le message demeure. La mosquée demeure. La communauté demeure.'],
]

// Espaces insécables : un guillemet ne reste jamais seul en bout de ligne.
const guillemets = (texte) => texte.replaceAll('« ', '«\u00a0').replaceAll(' »', '\u00a0»')

export default function Timeline() {
  const t = useT()

  return (
    <section id="timeline" className={cx(s.section, 'on-dark')} aria-labelledby="timeline-title">
      <Pattern className={s.pattern} />
      <div className="container">
        <LineReveal as="h2" id="timeline-title" className={s.title}>
          <span>
            {t('Le Fil du')} <em>{t('Temps')}</em>
          </span>
        </LineReveal>

        <ol className={s.steps} role="list">
          {STEPS.map(([year, title, body]) => (
            <Reveal as="li" className={s.step} key={year}>
              <p className={s.year}>
                <Motif name="rosette" className={s.star} />
                {t(year)}
              </p>
              <h3 className={s.stepTitle}>{t(title)}</h3>
              <p className={s.stepBody}>{guillemets(t(body))}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

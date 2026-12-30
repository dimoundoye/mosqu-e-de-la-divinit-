import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import Img from '../ui/Img'
import { cx } from '../../utils/helpers'
import { useT } from '../../utils/useT'
import s from './FetesDiaporama.module.css'

// Durée d'affichage de chaque photo, en millisecondes
const DUREE = 6000
const DUREE_LONGUE = 9000 // photos accompagnées d'une description à lire

function Chevron({ dir }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  )
}

// Diaporama plein écran des prières spéciales : les photos se relaient toutes
// seules, texte vert centré sur un fondu blanc. En pause au survol, au clavier,
// ou si le visiteur préfère limiter les animations (les flèches restent actives).
export default function FetesDiaporama({ slides }) {
  const t = useT()
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [survol, setSurvol] = useState(false)
  const touchX = useRef(null)

  const duree = slides[index].desc ? DUREE_LONGUE : DUREE
  const aller = (i) => setIndex((i + slides.length) % slides.length)

  useEffect(() => {
    if (reduce || survol) return undefined
    const timer = setTimeout(() => setIndex((i) => (i + 1) % slides.length), duree)
    return () => clearTimeout(timer)
  }, [index, duree, reduce, survol, slides.length])

  // Balayage du doigt sur mobile
  const finBalayage = (event) => {
    if (touchX.current === null) return
    const dx = event.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 45) aller(index + (dx < 0 ? 1 : -1))
  }

  return (
    <div
      className={s.diaporama}
      role="group"
      aria-roledescription="carousel"
      aria-label={t('Prières spéciales')}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setSurvol(true)}
      onPointerLeave={() => setSurvol(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setSurvol(true)}
      onBlur={() => setSurvol(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX
      }}
      onTouchEnd={finBalayage}
    >
      {slides.map((slide, i) => (
        <article key={slide.name} className={cx(s.slide, i === index && s.active)} aria-hidden={i !== index}>
          <Img src={slide.img} alt={slide.name} className={s.photo} style={{ '--cadrage': slide.cadrage, '--cadrage-mobile': slide.cadrageMobile, '--zoom': slide.zoom }} />
          <span className={cx(s.voile, slide.desc && s.voileLong)} aria-hidden="true" />
          <div className={cx('container', s.texte)}>
            <p className={s.arabe} lang="ar" dir="rtl">
              {slide.ar}
            </p>
            <h3 className={s.nom}>{slide.name}</h3>
            {slide.sub && <p className={s.sousTitre}>{slide.sub}</p>}
            <p className={s.heure}>{t(slide.time)}</p>
            {slide.desc && <p className={s.description}>{t(slide.desc)}</p>}
          </div>
        </article>
      ))}

      <button type="button" className={cx(s.fleche, s.precedent)} onClick={() => aller(index - 1)} aria-label={t('Précédent')}>
        <Chevron dir="prev" />
      </button>
      <button type="button" className={cx(s.fleche, s.suivant)} onClick={() => aller(index + 1)} aria-label={t('Suivant')}>
        <Chevron dir="next" />
      </button>
    </div>
  )
}

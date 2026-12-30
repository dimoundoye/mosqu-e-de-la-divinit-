import { Link, useLocation, useNavigate } from 'react-router-dom'
import Logo from '../ui/Logo'
import { FOOTER_NAV, FOOTER_SECTIONS, SOCIAL_LINKS } from '../../data/content'
import { cx } from '../../utils/helpers'
import { useT } from '../../utils/useT'
import s from './Footer.module.css'

// Pied de page centré : logo et adresse, réseaux sociaux, navigation, mentions
export default function Footer() {
  const t = useT()
  const navigate = useNavigate()
  const accueil = useLocation().pathname === '/'

  // La section Boutique s'efface quand aucun article n'est en vedette :
  // le lien ouvre alors la page Boutique au lieu de ne rien faire.
  const versBoutique = (event) => {
    if (document.getElementById('boutique')) return
    event.preventDefault()
    navigate('/boutique')
  }

  return (
    <footer className={cx(s.footer, 'on-dark')}>
      <div className={cx('container', s.inner)}>
        <div className={s.brand}>
          <Logo variant="full" className={s.logo} label="Mosquée de la Divinité" />
          <p className={s.name}>{t('Mosquée de la Divinité')}</p>
          <p className={s.tagline}>{t('Masdjidou Rabbani · Ouakam · Corniche-Ouest · Dakar · Sénégal')}</p>
        </div>

        <div>
          <h2 className={s.heading}>{t('Suivez-nous sur')}</h2>
          <ul className={s.socials}>
            {SOCIAL_LINKS.map(({ Icon, label, url }) => (
              <li key={label}>
                <a href={url} target="_blank" rel="noreferrer" className={s.social} aria-label={label} title={label}>
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Link et non <a> : depuis une autre page, une ancre nue ajoute le
            hash sans jamais ramener sur l'accueil. */}
        <nav aria-label={t('Navigation')}>
          <ul className={s.links}>
            {(accueil ? FOOTER_SECTIONS : FOOTER_NAV).map(([label, href]) => (
              <li key={href + label}>
                <Link to={`/${href}`} className={s.link} onClick={accueil && href === '#boutique' ? versBoutique : undefined}>
                  {t(label)}
                </Link>
              </li>
            ))}
            {!accueil && (
              <li>
                <Link to="/patrimoine" className={s.link}>
                  {t('Patrimoine')}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>

      <div className={s.bottom}>
        <p>
          mosqueedeladivinite.org · {t('Site officiel')} · {t('Mouvement Naby Allah')}
        </p>
        <p>© 2026 {t('Mouvement Naby Allah')}</p>
      </div>
    </footer>
  )
}

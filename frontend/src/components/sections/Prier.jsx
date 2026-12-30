import { images } from '../../data/content'
import koriteImg from '../../assets/photo/Korite.jpg'
import tabaskiImg from '../../assets/photo/Tabaski.jpg'
import fayfaatImg from '../../assets/photo/Fayfaat.jpg'
import tasbihImg from '../../assets/photo/Journées prieres.jpg'
import Img from '../ui/Img'
import LineReveal from '../ui/LineReveal'
import ParallaxImage from '../ui/ParallaxImage'
import Pattern from '../ui/Pattern'
import Reveal from '../ui/Reveal'
import { cx } from '../../utils/helpers'
import { useT } from '../../utils/useT'
import { useVieMosquee } from '../../hooks/useVieMosquee'
import FetesDiaporama from './FetesDiaporama'
import s from './Prier.module.css'

// PRIER — « Les Heures Sacrées » : les 5 prières, le Jumaah, les prières spéciales et propres
// Les heures viennent du dashboard (API /vie-mosquee) ; la liste ci-dessous
// sert de repli tant que l'API n'a pas répondu ou si elle est injoignable.
const PRAYERS = [
  ['الفجر', 'Fajr', '05:45', images.fajrImg],
  ['الظهر', 'Dhuhr', '13:15', images.jumaaImg],
  ['العصر', 'Asr', '16:40', images.asrImg],
  ['المغرب', 'Maghrib', '19:30', images.maghribImg],
  ['العشاء', 'Isha', '20:45', images.ishaImg],
]

// Photos des prières, livrées avec le site et retrouvées par clé
const PRAYER_IMAGES = {
  fajr: images.fajrImg,
  dhuhr: images.jumaaImg,
  asr: images.asrImg,
  maghrib: images.maghribImg,
  isha: images.ishaImg,
}

const JUMAAH_REPLI = 'Chaque vendredi à 14h00'

// Prières spéciales : les deux fêtes, puis les prières propres à la mosquée
const SPECIALS = [
  {
    ar: 'صَلَاة الفِطْر',
    name: 'Julli Korité',
    sub: 'Eid al-Fitr',
    time: 'généralement à 9h00',
    img: koriteImg,
    cadrage: '78%',
    cadrageMobile: '26%', // personnages à gauche de la photo
  },
  {
    ar: 'صَلَاة الأَضْحَى',
    name: 'Julli Tabaski',
    sub: 'Eid al-Adha',
    time: 'généralement à 9h00',
    img: tabaskiImg,
    cadrage: '8%', // garde la tête du bélier et les minarets
    cadrageMobile: '56%',
  },
  {
    ar: 'صَلَاة الفَيْفَات',
    name: 'Salatul Fayfaat',
    time: 'Dernier vendredi du Ramadan, après le Jumaah',
    desc: 'Une prière de réparation. Pour les prières accomplies imparfaitement ou oubliées sans le vouloir, afin de les réparer devant Dieu.',
    img: fayfaatImg,
    cadrage: '100%', // bas de la photo : les fidèles en prière
    zoom: 1.25, // agrandie depuis le bas : la foule remonte dans le cadre
  },
  {
    ar: 'صَلَاة التَّسْبِيح',
    name: 'Salatul Tasbih',
    time: 'Dernier ou avant-dernier vendredi de décembre, après le Jumaah',
    desc: 'La prière de glorification. Allah pardonne vos péchés passés et futurs, grands et petits, oubliés ou intentionnels.',
    img: tasbihImg,
    cadrage: '30%',
  },
]

export default function Prier() {
  const t = useT()
  const vie = useVieMosquee()
  const quotidiennes = (vie?.horaires || []).filter((h) => h.cle !== 'jumaah')
  const prayers = quotidiennes.length
    ? quotidiennes.map((h) => [h.nomArabe, h.nom, h.heure, PRAYER_IMAGES[h.cle]])
    : PRAYERS
  const jumaahHeure = vie?.horaires?.find((h) => h.cle === 'jumaah')?.heure || JUMAAH_REPLI

  return (
    <section id="prier" className={s.section} aria-labelledby="prier-title">
      <div className="container">
        <header className={s.head}>
          <LineReveal as="h2" id="prier-title" className={s.title}>
            <span>{t('La prière,')}</span>
            <em>{t('au cœur du lieu.')}</em>
          </LineReveal>
        </header>

        {/* Les cinq prières quotidiennes */}
        <ol className={s.prayers}>
          {prayers.map(([ar, name, time, img], i) => (
            <Reveal as="li" className={cx(s.prayer, 'on-dark')} key={name} delay={i * 0.07}>
              {img ? <Img src={img} alt={name} className={s.prayerImg} /> : <span className={s.prayerImg} />}
              <span className={s.prayerShade} aria-hidden="true" />
              <p className={s.prayerAr} lang="ar" dir="rtl">
                {ar}
              </p>
              <div className={s.prayerFoot}>
                <p className={s.prayerName}>{name}</p>
                <p className={s.prayerTime}>{time}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Jumaah — prière du vendredi */}
        <h3 className={s.sousTitre}>
          {t('Prière du')} <em>{t('vendredi')}</em>
        </h3>
        <div className={s.jumaah}>
          <ParallaxImage
            src={images.jumaaImg}
            alt={t('Prière du vendredi à la Mosquée de la Divinité')}
            ratio="16 / 9"
            className={s.jumaahImg}
          />
          <Reveal className={cx(s.jumaahCard, 'on-dark')} y={40}>
            <Pattern fade="right" className={s.jumaahPattern} />
            <div className={s.jumaahRow}>
              <p className={s.jumaahAr} lang="ar" dir="rtl">
                الجُمُعَة
              </p>
              <div className={s.jumaahContent}>
                <p className={s.jumaahLabel}>Jumaah</p>
                <p className={s.jumaahTime}>{t(jumaahHeure)}</p>
              </div>
            </div>
            <div className={s.jumaahNote}>
              <span>{t('Tenue recommandée')}</span>
              <p>{t('La tenue blanche est de mise pour la prière du vendredi.')}</p>
            </div>
          </Reveal>
        </div>

        <h3 className={s.sousTitre}>
          {t('Prières')} <em>{t('spéciales')}</em>
        </h3>
      </div>

      {/* Prières spéciales : diaporama bord à bord */}
      <FetesDiaporama slides={SPECIALS} />
    </section>
  )
}

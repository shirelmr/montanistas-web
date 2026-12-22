import { useState } from 'react'
import { FiImage } from 'react-icons/fi'
import VideoEmbed from '../ui/VideoEmbed'
import Lightbox from '../ui/Lightbox'
import { useLanguage } from '../../i18n/LanguageContext'
import { interviews } from '../../data/media'
import { ui } from '../../data/common'
import './Interviews.css'

// A photo in the space a video would take, with a count when there are
// more; clicking it opens them large.
function InterviewPhoto({ photos }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(null)
  const [first] = photos

  return (
    <>
      <button type="button" className="interviews__photo" onClick={() => setOpen(0)}>
        <img src={first.src} alt={t(first.alt)} loading="lazy" style={{ objectPosition: first.at }} />
        {photos.length > 1 && (
          <span className="interviews__count">
            <FiImage aria-hidden="true" /> {photos.length} {t(ui.photos)}
          </span>
        )}
      </button>
      {open !== null && (
        <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  )
}

const itemKey = (item) => item.video?.title ?? item.photos[0].src

export default function Interviews({ tone = 'grey' }) {
  const { t } = useLanguage()

  return (
    <section className={`interviews section section--${tone}`}>
      <div className="container--narrow">
        <h2 className="section-title">{t(interviews.heading)}</h2>
        <div className="interviews__rows">
          {interviews.rows.map((row) => (
            <div
              key={itemKey(row[0])}
              className={`interviews__row ${row.length > 1 ? 'interviews__row--pair' : ''}`}
            >
              {row.map((item) => (
                <article key={itemKey(item)} className="interviews__item">
                  {item.video ? <VideoEmbed video={item.video} /> : <InterviewPhoto photos={item.photos} />}
                  <h3 className="interviews__title">{t(item.title)}</h3>
                  <p className="interviews__text">{t(item.text)}</p>
                </article>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import VideoEmbed from '../ui/VideoEmbed'
import Lightbox from '../ui/Lightbox'
import { useLanguage } from '../../i18n/LanguageContext'
import './MediaRows.css'

// A row's photos in the space a video would take (side by side, or stacked
// for panoramas), or in a strip under the row's video. Each is aimed at its
// optional `at` point. Clicking one opens it large.
function RowPhotos({ photos, layout }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState(null)

  return (
    <div className={`media__photos ${layout ? `media__photos--${layout}` : ''}`}>
      {photos.map((photo, i) => (
        <button key={photo.src} type="button" className="media__photo" onClick={() => setOpen(i)}>
          <img src={photo.src} alt={t(photo.alt)} loading="lazy" style={{ objectPosition: photo.at }} />
        </button>
      ))}
      {open !== null && (
        <Lightbox photos={photos} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  )
}

// List of videos (or a few photos) with a description beside each,
// alternating sides per row.
export default function MediaRows({ heading, items, tone = 'dark' }) {
  const { t } = useLanguage()

  return (
    <section className={`media section section--${tone}`}>
      <div className="container--narrow">
        <h2 className="section-title">{t(heading)}</h2>
        <div className="media__rows">
          {items.map((item, i) => (
            <article
              key={item.video?.title ?? item.photos[0].src}
              className={`media__row ${i % 2 ? 'media__row--reverse' : ''}`}
            >
              <div className="media__video">
                {item.video && <VideoEmbed video={item.video} />}
                {item.photos && (
                  <RowPhotos photos={item.photos} layout={item.video ? 'under' : item.photoLayout} />
                )}
              </div>
              <div className="media__text">
                <h3 className="media__title">{t(item.title)}</h3>
                <div className="media__body">
                  {t(item.text).map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

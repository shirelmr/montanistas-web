import { useState } from 'react'
import { FaYoutube, FaPlay } from 'react-icons/fa6'
import { useLanguage } from '../../i18n/LanguageContext'
import { ui } from '../../data/common'
import './VideoEmbed.css'

function embedUrl({ youtubeId, vimeoId }) {
  if (youtubeId) return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`
  if (vimeoId) return `https://player.vimeo.com/video/${vimeoId}?autoplay=1`
  return null
}

// YouTube/Vimeo player, or one of our own clips, that only loads once it's
// clicked, so a page with dozens of videos stays fast. Without a video it
// shows a placeholder.
export default function VideoEmbed({ video }) {
  const { t } = useLanguage()
  const [playing, setPlaying] = useState(false)
  const embed = embedUrl(video)
  const playable = Boolean(video.src || embed)

  if (playing && video.src) {
    return (
      <div className="video">
        <video
          className="video__frame"
          src={video.src}
          poster={video.poster}
          aria-label={video.title}
          controls
          autoPlay
          playsInline
        />
      </div>
    )
  }

  if (playing && embed) {
    return (
      <div className="video">
        <iframe
          className="video__frame"
          src={embed}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    )
  }

  const thumb = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : video.poster

  return (
    <button
      type="button"
      className={`video video--cover ${thumb ? '' : 'video--placeholder'} ${video.src ? 'video--own' : ''}`}
      onClick={() => setPlaying(true)}
      disabled={!playable}
      aria-label={playable ? `${t(ui.play)}: ${video.title}` : `${video.title} (${t(ui.videoPending)})`}
    >
      {thumb && <img className="video__thumb" src={thumb} alt="" loading="lazy" />}
      <span className="video__title">{video.title}</span>
      <span className="video__play" aria-hidden="true">
        {video.vimeoId || video.src ? <FaPlay /> : <FaYoutube />}
      </span>
      {!playable && <span className="video__note">{t(ui.videoPending)}</span>}
    </button>
  )
}

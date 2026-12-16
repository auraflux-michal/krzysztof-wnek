'use client'

import { useRef, useState } from 'react'

export default function LpVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  function play() {
    setStarted(true)
    ref.current?.play().catch(() => {})
  }

  return (
    <div className="lp-video">
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        aria-label={label}
      />
      {!started && (
        <button type="button" className="lp-video-play" onClick={play} aria-label={`Odtwórz: ${label}`}>
          <span className="lp-video-btn">
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
          </span>
          <span className="lp-video-meta">Odtwórz wideo</span>
        </button>
      )}
    </div>
  )
}

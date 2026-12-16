import '../globals.css'
import './landing.css'
import RevealObserver from '@/components/RevealObserver'
import VideoModal from '@/components/VideoModal'

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="lp-top">
        <div className="lp-top-inner">
          <div className="nav-brand">
            <div className="mono-kw">KW</div>
            <div className="nav-brand-name">Krzysztof Wnęk</div>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="lp-foot">
        <div className="wrap lp-foot-inner">
          <div>© 2026 Krzysztof Wnęk</div>
          <div className="foot-credit">
            Created with love by{' '}
            <a href="https://auraflux.pl" target="_blank" rel="noreferrer">auraflux.pl</a>
          </div>
        </div>
      </footer>
      <VideoModal />
      <RevealObserver />
    </>
  )
}

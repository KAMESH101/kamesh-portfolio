import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { getMeta } from './lib/meta'
import { CaseStudy } from './pages/CaseStudy'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

/** Scrolls to hash targets and page tops, and keeps head tags right after client-side navigation. */
function RouteEffects() {
  const { pathname, hash, key } = useLocation()
  const type = useNavigationType()
  const previousPath = useRef(pathname)

  useEffect(() => {
    const changedPage = previousPath.current !== pathname
    previousPath.current = pathname
    // Back and forward keep the browser's own restored position.
    if (type !== 'POP') {
      const target = hash && document.getElementById(hash.slice(1))
      const behavior = changedPage ? 'instant' : 'auto'
      if (target) target.scrollIntoView({ behavior })
      else window.scrollTo({ top: 0, behavior })
      if (changedPage) document.getElementById('main')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, type])

  useEffect(() => {
    const meta = getMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (canonical) canonical.href = new URL(pathname, canonical.href).href
  }, [pathname])
  return null
}

export const App = () => (
  <ErrorBoundary>
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-plum focus:px-5 focus:py-3 focus:text-cream">Skip to content</a>
        <RouteEffects />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActions />
      </MotionConfig>
    </LazyMotion>
  </ErrorBoundary>
)

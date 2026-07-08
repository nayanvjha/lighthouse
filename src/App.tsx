import { Suspense, lazy, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './providers/ThemeProvider'
import { SmoothScrollProvider } from './providers/SmoothScrollProvider'
import { LoadingScreen } from './components/layout/LoadingScreen'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Cursor } from './components/ui/Cursor'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Hero } from './components/sections/Hero'
import { TrustStrip } from './components/sections/TrustStrip'

// Below-the-fold sections are code-split to keep the hero payload lean.
const About = lazy(() => import('./components/sections/About').then((m) => ({ default: m.About })))
const Expertise = lazy(() => import('./components/sections/Expertise').then((m) => ({ default: m.Expertise })))
const Projects = lazy(() => import('./components/sections/Projects').then((m) => ({ default: m.Projects })))
const Ctf = lazy(() => import('./components/sections/Ctf').then((m) => ({ default: m.Ctf })))
const Experience = lazy(() => import('./components/sections/Experience').then((m) => ({ default: m.Experience })))
const TechConstellation = lazy(() =>
  import('./components/sections/TechConstellation').then((m) => ({ default: m.TechConstellation })),
)
const GitHub = lazy(() => import('./components/sections/GitHub').then((m) => ({ default: m.GitHub })))
const Research = lazy(() => import('./components/sections/Research').then((m) => ({ default: m.Research })))
const Contact = lazy(() => import('./components/sections/Contact').then((m) => ({ default: m.Contact })))

const SectionFallback = () => <div className="min-h-[40vh]" aria-hidden />

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
      <LoadingScreen onDone={() => setReady(true)} />

      <div className="grain-layer" aria-hidden />
      <div className="vignette-layer" aria-hidden />
      <Cursor />
      <ScrollProgress />

      <SmoothScrollProvider>
        <Navbar />
        <main className={ready ? '' : 'pointer-events-none'}>
          <Hero />
          <TrustStrip />
          <Suspense fallback={<SectionFallback />}>
            <About />
            <Expertise />
            <Projects />
            <Ctf />
            <Experience />
            <TechConstellation />
            <GitHub />
            <Research />
            <Contact />
          </Suspense>
        </main>
        <Footer />
      </SmoothScrollProvider>
      </MotionConfig>
    </ThemeProvider>
  )
}

import { Suspense, lazy } from 'react'
import { useIsMobile, usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { R3FBoundary } from './R3FBoundary'
import { SceneFallback } from './SceneFallback'

const IntelligenceMesh = lazy(() =>
  import('./IntelligenceMesh').then((m) => ({ default: m.IntelligenceMesh })),
)

/**
 * Decides between the WebGL intelligence-mesh and a static aurora fallback,
 * based on device capability + user motion preference. Always safe.
 */
export function HeroBackground() {
  const isMobile = useIsMobile()
  const reduced = usePrefersReducedMotion()

  if (isMobile || reduced) return <SceneFallback />

  return (
    <R3FBoundary fallback={<SceneFallback />}>
      <Suspense fallback={<SceneFallback />}>
        <IntelligenceMesh nodeCount={90} />
      </Suspense>
    </R3FBoundary>
  )
}

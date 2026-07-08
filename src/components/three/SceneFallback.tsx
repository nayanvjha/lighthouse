/** Static, GPU-free aurora gradient used on low-end devices / reduced motion. */
export function SceneFallback() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="aurora"
        style={{
          width: '52vw',
          height: '52vw',
          top: '-8%',
          left: '8%',
          background: 'var(--glow-1)',
        }}
      />
      <div
        className="aurora"
        style={{
          width: '40vw',
          height: '40vw',
          top: '18%',
          right: '4%',
          background: 'var(--glow-3)',
        }}
      />
      <div
        className="aurora"
        style={{
          width: '34vw',
          height: '34vw',
          bottom: '-6%',
          left: '32%',
          background: 'var(--glow-2)',
        }}
      />
    </div>
  )
}

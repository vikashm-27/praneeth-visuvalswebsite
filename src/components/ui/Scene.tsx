import React from 'react'

interface SceneProps {
  children: React.ReactNode
  /** Runway length in viewport heights (vh). Default is 5.5 */
  viewports?: number
  className?: string
}

/**
 * Scene component providing the sticky hold + runway architecture.
 *
 * It renders two siblings:
 * 1. A sticky [data-scene] hold that stays pinned at top: 0 for the duration of the runway.
 * 2. A [data-runway] spacer in normal document flow that owns the scene's scroll distance.
 *
 * This eliminates JS pin-spacers and allows Lenis + ScrollTrigger to scrub
 * with 100% smooth, natural browser scrolling without layout shifts.
 */
export function Scene({ children, viewports = 3.0, className = '' }: SceneProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Sticky hold */}
      <div data-scene className="sticky top-0 h-[100svh] w-full overflow-hidden z-20">
        {children}
      </div>
      {/* Normal-flow runway spacer */}
      <div
        data-runway
        style={{ height: `${viewports * 100}vh` }}
        className="w-full pointer-events-none"
        aria-hidden="true"
      />
    </div>
  )
}

export default Scene

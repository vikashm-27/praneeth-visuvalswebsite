import { useEffect, useRef } from 'react'

const images = [
  'https://praneethvisuals.com/IMG_1424.jpg',
  'https://praneethvisuals.com/IMG_1430.jpg',
  'https://praneethvisuals.com/IMG_1425.jpg',
  'https://praneethvisuals.com/IMG_3197.png',
  'https://praneethvisuals.com/IMG_5079.jpg',
  'https://praneethvisuals.com/wedding-1.jpg',
  'https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg',
]

const row2Images = [
  'https://praneethvisuals.com/IMG_5079.jpg',
  'https://praneethvisuals.com/wedding-1.jpg',
  'https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg',
  'https://praneethvisuals.com/IMG_1424.jpg',
  'https://praneethvisuals.com/IMG_1430.jpg',
  'https://praneethvisuals.com/IMG_1425.jpg',
  'https://praneethvisuals.com/IMG_3197.png',
]

const row1 = [...images, ...images, ...images]
const row2 = [...row2Images, ...row2Images, ...row2Images]

const MarqueeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const row1Ref = useRef<HTMLDivElement>(null)
  const row2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let isVisible = false
    let animationFrameId: number | null = null
    let cachedSectionTop = 0
    let cachedWindowHeight = window.innerHeight

    const updateGeometry = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      cachedSectionTop = rect.top + window.scrollY
      cachedWindowHeight = window.innerHeight
    }

    const updateTransforms = () => {
      if (!isVisible) return
      const scrollOffset = (window.scrollY - cachedSectionTop + cachedWindowHeight) * 0.25
      const offset1 = scrollOffset - 300
      const offset2 = -(scrollOffset - 300)

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset1}px, 0, 0)`
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${offset2}px, 0, 0)`
      }
      animationFrameId = null
    }

    const onScroll = () => {
      if (!isVisible || animationFrameId !== null) return
      animationFrameId = requestAnimationFrame(updateTransforms)
    }

    const onResize = () => {
      updateGeometry()
      if (isVisible) {
        updateTransforms()
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting
        if (isVisible) {
          updateGeometry()
          updateTransforms()
        }
      },
      { rootMargin: '200px 0px' }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    updateGeometry()
    updateTransforms()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId)
      }
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section ref={sectionRef} className="bg-[var(--bg-base)] pt-16 sm:pt-24 pb-12 overflow-hidden relative border-y border-[var(--accent-border)] transition-colors duration-500">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Row 1 */}
        <div
          ref={row1Ref}
          className="flex gap-4 sm:gap-6"
          style={{
            transform: 'translate3d(-300px, 0, 0)',
            willChange: 'transform',
          }}
        >
          {row1.map((src, i) => (
            <div
              key={`r1-${i}`}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[260px] rounded-3xl overflow-hidden flex-shrink-0 border border-[var(--accent-border)] shadow-xl group bg-[var(--bg-card)]"
            >
              <img
                src={src}
                alt="Portfolio work"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div
          ref={row2Ref}
          className="flex gap-4 sm:gap-6"
          style={{
            transform: 'translate3d(300px, 0, 0)',
            willChange: 'transform',
          }}
        >
          {row2.map((src, i) => (
            <div
              key={`r2-${i}`}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[260px] rounded-3xl overflow-hidden flex-shrink-0 border border-[var(--accent-border)] shadow-xl group bg-[var(--bg-card)]"
            >
              <img
                src={src}
                alt="Portfolio work"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MarqueeSection

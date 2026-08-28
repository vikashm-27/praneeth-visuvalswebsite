import { useEffect, useRef, useState } from 'react'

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
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return
      const sectionTop = sectionRef.current.offsetTop
      const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.25
      setOffset(scrollOffset)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#0A0403] pt-16 sm:pt-24 pb-12 overflow-hidden relative border-y border-[#D48E7C]/10">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Row 1 */}
        <div
          className="flex gap-4 sm:gap-6"
          style={{
            transform: `translateX(${offset - 300}px)`,
            willChange: 'transform',
          }}
        >
          {row1.map((src, i) => (
            <div
              key={`r1-${i}`}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[260px] rounded-3xl overflow-hidden flex-shrink-0 border border-[#D48E7C]/20 shadow-xl group"
            >
              <img
                src={src}
                alt="Portfolio work"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div
          className="flex gap-4 sm:gap-6"
          style={{
            transform: `translateX(${-(offset - 300)}px)`,
            willChange: 'transform',
          }}
        >
          {row2.map((src, i) => (
            <div
              key={`r2-${i}`}
              className="w-[320px] sm:w-[420px] h-[200px] sm:h-[260px] rounded-3xl overflow-hidden flex-shrink-0 border border-[#D48E7C]/20 shadow-xl group"
            >
              <img
                src={src}
                alt="Portfolio work"
                loading="lazy"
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

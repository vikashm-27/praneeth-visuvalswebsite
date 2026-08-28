import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FadeIn from '../ui/FadeIn'
import { Sparkles, ArrowUpRight } from 'lucide-react'

const portfolioItems = [
  {
    num: '01',
    category: 'Editorial & Fashion',
    name: 'Velvet & Concrete',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_1430.jpg',
    desc: 'Architectural lines meeting high-fashion texture in natural light.',
    rotation: 4,
  },
  {
    num: '02',
    category: 'Destination Wedding',
    name: 'The Garden Vows',
    year: '2026',
    image: 'https://praneethvisuals.com/wedding-1.jpg',
    desc: 'Intimate candid moments and timeless emotions documented on 35mm & 4K cinema.',
    rotation: -4,
  },
  {
    num: '03',
    category: 'Cinematic Visuals',
    name: 'Midnight Drift',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_1425.jpg',
    desc: 'Moody night cinematography with handcrafted color grading.',
    rotation: 4,
  },
  {
    num: '04',
    category: 'Fine Art Portraiture',
    name: 'Serene Morning',
    year: '2026',
    image: 'https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg',
    desc: 'Signature portrait session capturing quiet confidence and authentic presence.',
    rotation: -3,
  },
  {
    num: '05',
    category: 'Commercial Street',
    name: 'Behind The Glass',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_5079.jpg',
    desc: 'Cinematic urban storytelling blending ambient reflections and candid energy.',
    rotation: 3,
  },
]

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsWrapperRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)

      const cardElements = cardRefs.current.filter(Boolean) as HTMLDivElement[]
      const totalCards = cardElements.length

      if (totalCards === 0 || !cardElements[0]) return

      // Initial state: first card is in place, subsequent cards wait below
      gsap.set(cardElements[0], { y: '0%', scale: 1, rotation: 0, opacity: 1 })

      for (let i = 1; i < totalCards; i++) {
        gsap.set(cardElements[i], {
          y: '100%',
          scale: 1,
          rotation: 0,
          opacity: 1,
        })
      }

      // GSAP ScrollTrigger timeline to scrub through cards
      const scrollTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: cardsWrapperRef.current,
          start: 'top top+=60',
          end: `+=${window.innerHeight * (totalCards - 0.5)}`,
          pin: true,
          scrub: 0.6,
          pinSpacing: true,
          anticipatePin: 1,
        },
      })

      for (let i = 0; i < totalCards - 1; i++) {
        const currentCard = cardElements[i]
        const nextCard = cardElements[i + 1]
        const position = i

        if (!currentCard || !nextCard) continue

        // Current card shrinks, rotates slightly, and dims
        scrollTimeline.to(
          currentCard,
          {
            scale: 0.88,
            rotation: portfolioItems[i].rotation,
            opacity: 0.6,
            duration: 1,
            ease: 'power2.inOut',
          },
          position,
        )

        // Next card slides in smoothly from below
        scrollTimeline.to(
          nextCard,
          {
            y: '0%',
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 1,
            ease: 'power2.inOut',
          },
          position,
        )
      }

      const resizeObserver = new ResizeObserver(() => {
        ScrollTrigger.refresh()
      })

      if (containerRef.current) {
        resizeObserver.observe(containerRef.current)
      }

      return () => {
        resizeObserver.disconnect()
        scrollTimeline.kill()
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
      }
    },
    { scope: containerRef },
  )

  return (
    <section
      id="portfolio"
      ref={containerRef}
      className="bg-[#0A0403] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-10 pt-20 sm:pt-28 pb-10 border-t border-[#D48E7C]/15 overflow-hidden"
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 mb-10 sm:mb-14 text-center">
        <FadeIn delay={0} y={30} className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A110D]/60 border border-[#D48E7C]/25 text-[#E2A995] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span>CURATED PORTFOLIO</span>
          </div>

          <h2
            className="font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.5rem, 7vw, 96px)', lineHeight: 1.05 }}
          >
            Visual Narrative<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Through a Curator's Lens</span>
          </h2>
          <p className="text-[#CBBBB6] font-light max-w-2xl mt-3 text-sm sm:text-base leading-relaxed">
            Scroll down to explore each curated film and photography piece through our smooth stack transition.
          </p>
        </FadeIn>
      </div>

      {/* GSAP Pinned Sticky Cards Stage */}
      <div
        ref={cardsWrapperRef}
        className="relative w-full h-[75vh] sm:h-[82vh] max-h-[800px] flex items-center justify-center px-4 sm:px-8 md:px-12"
      >
        <div className="relative w-full max-w-5xl h-full rounded-[32px] sm:rounded-[44px] overflow-hidden shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
          {portfolioItems.map((item, i) => (
            <div
              key={item.num}
              ref={(el) => {
                cardRefs.current[i] = el
              }}
              className="absolute inset-0 w-full h-full rounded-[32px] sm:rounded-[44px] overflow-hidden bg-[#160806] border border-[#D48E7C]/25 shadow-2xl cursor-pointer group will-change-transform"
            >
              {/* Background Photography */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.6s] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                />
              </div>

              {/* Dark Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E0605] via-[#0E0605]/45 to-black/30 opacity-85 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content Box */}
              <div className="absolute inset-0 p-6 sm:p-10 md:p-14 flex flex-col justify-between z-10 pointer-events-auto">
                {/* Top Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="font-black gold-gradient-text text-3xl sm:text-5xl md:text-6xl font-kanit">
                      {item.num}
                    </span>
                    <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] px-3.5 py-1 rounded-full bg-[#1C0B08]/85 backdrop-blur-md border border-[#D48E7C]/30 text-[#E2A995] font-semibold">
                      {item.year}
                    </span>
                  </div>

                  {/* Top Right CTA Arrow */}
                  <a
                    href="#contact"
                    className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/25 hover:bg-white hover:text-black text-white transition-all duration-300 shadow-xl group/btn"
                    aria-label="View Project"
                  >
                    <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>

                {/* Bottom Row: Metadata & Title */}
                <div className="transform transition-transform duration-500">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#2A110D]/80 border border-[#D48E7C]/30 text-[#E2A995] text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold mb-2 sm:mb-3">
                    {item.category}
                  </div>
                  <h3 className="text-white font-bold uppercase leading-tight text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 sm:mb-3">
                    {item.name}
                  </h3>
                  <p className="text-[#E6DDD9]/90 font-light text-xs sm:text-sm md:text-base max-w-xl line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection

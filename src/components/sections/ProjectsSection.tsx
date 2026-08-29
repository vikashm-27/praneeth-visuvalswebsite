import { useState, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FadeIn from '../ui/FadeIn'
import { Sparkles, ArrowUpRight, X, Film, Camera, Play, CheckCircle2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PortfolioItem {
  num: string
  category: string
  name: string
  year: string
  image: string
  desc: string
  fullStory: string
  gear: string[]
  deliverables: string[]
  rotation: number
}

const portfolioItems: PortfolioItem[] = [
  {
    num: '01',
    category: 'Editorial & Fashion',
    name: 'Velvet & Concrete',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_1430.jpg',
    desc: 'Architectural lines meeting high-fashion texture in natural light.',
    fullStory: 'Shot in metropolitan brutalist locations with natural afternoon shadows. Created to blend textured haute couture styling with sharp architectural geometry, color graded on DaVinci Resolve with a custom 35mm film print emulation.',
    gear: ['Sony FX6 Cinema Camera', 'Cooke Anamorphic /i Prime', 'Aputure 600d Pro', '1/4 Black Pro-Mist'],
    deliverables: ['1x 4K Master Brand Film', '6x Vertical Reels for Social', '24x High-Res Editorial Stills'],
    rotation: 4,
  },
  {
    num: '02',
    category: 'Destination Wedding',
    name: 'The Garden Vows',
    year: '2026',
    image: 'https://praneethvisuals.com/wedding-1.jpg',
    desc: 'Intimate candid moments and timeless emotions documented on 35mm & 4K cinema.',
    fullStory: 'An intimate heritage wedding captured across two days of celebration. Emphasized authentic documentary storytelling with warm, sun-drenched natural highlights and candid audio recordings woven into the final cinematic film.',
    gear: ['Dual Sony A7S III', 'Sony GM 24-70mm f/2.8 II', 'Sennheiser MKH 416', 'DJI Ronin RS3 Pro'],
    deliverables: ['1x 12-Min Cinema Featurette', '1x 60s Social Teaser', 'Full RAW 4K Speech Archive'],
    rotation: -4,
  },
  {
    num: '03',
    category: 'Cinematic Visuals',
    name: 'Midnight Drift',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_1425.jpg',
    desc: 'Moody night cinematography with handcrafted color grading.',
    fullStory: 'A nocturnal creative exploration utilizing neon practical reflections and high-ISO low-light sensor performance. Designed to create a modern cyber-noir narrative with subtle camera glides and atmospheric ambient soundscapes.',
    gear: ['Sony FX3 Cinema Line', 'Sirui Venus 50mm Anamorphic', 'Nanlite Pavotube II 30X RGB'],
    deliverables: ['1x 90s Visual Vignette', '12x Color-Graded Stills'],
    rotation: 4,
  },
  {
    num: '04',
    category: 'Fine Art Portraiture',
    name: 'Serene Morning',
    year: '2026',
    image: 'https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg',
    desc: 'Signature portrait session capturing quiet confidence and authentic presence.',
    fullStory: 'Studio portrait commission focusing on minimalist styling, gentle Rembrandt key lighting, and tactile monochrome textures. Designed for prominent personal brand identities and editorial press kits.',
    gear: ['Hasselblad X2D 100C / Sony A7R V', 'Profoto B10X Plus with 5ft Octa', 'Capture One Pro Studio'],
    deliverables: ['18x Master Retouched Portraits', 'Press & Web Kit Packages'],
    rotation: -3,
  },
  {
    num: '05',
    category: 'Commercial Street',
    name: 'Behind The Glass',
    year: '2026',
    image: 'https://praneethvisuals.com/IMG_5079.jpg',
    desc: 'Cinematic urban storytelling blending ambient reflections and candid energy.',
    fullStory: 'A high-energy urban commercial commission exploring contemporary street style, artisan coffee craft, and metropolitan pace through seamless match-cut cinematography and punchy sound design.',
    gear: ['Sony FX6 + DJI Transmission', 'Zeiss Batis 40mm & 85mm', 'EasyRig Vario 5'],
    deliverables: ['3x Commercial Ad Variations (15s/30s/60s)', '30x High-Res Campaign Stills'],
    rotation: 3,
  },
]

const ProjectsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsWrapperRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null)

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger)

      const cardElements = cardRefs.current.filter(Boolean) as HTMLDivElement[]
      const totalCards = cardElements.length

      if (totalCards === 0 || !cardElements[0]) return

      gsap.set(cardElements[0], { y: '0%', scale: 1, rotation: 0, opacity: 1 })

      for (let i = 1; i < totalCards; i++) {
        gsap.set(cardElements[i], {
          y: '100%',
          scale: 1,
          rotation: 0,
          opacity: 1,
        })
      }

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

      let resizeTimeout: ReturnType<typeof setTimeout> | null = null
      const debouncedRefresh = () => {
        if (resizeTimeout) clearTimeout(resizeTimeout)
        resizeTimeout = setTimeout(() => {
          ScrollTrigger.refresh()
        }, 150)
      }

      window.addEventListener('resize', debouncedRefresh, { passive: true })

      return () => {
        if (resizeTimeout) clearTimeout(resizeTimeout)
        window.removeEventListener('resize', debouncedRefresh)
        scrollTimeline.kill()
      }
    },
    { scope: containerRef },
  )

  return (
    <section
      id="portfolio"
      ref={containerRef}
      className="bg-[var(--bg-base)] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] relative z-10 pt-20 sm:pt-28 pb-10 border-t border-[var(--accent-border)] overflow-hidden transition-colors duration-500"
    >
      {/* Header */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 md:px-12 mb-10 sm:mb-14 text-center">
        <FadeIn delay={0} y={30} className="flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-card)]/60 border border-[var(--accent-border)] text-[var(--accent-primary)] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="font-cinzel font-bold">CURATED PORTFOLIO</span>
          </div>

          <h2
            className="font-cinzel font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 84px)', lineHeight: 1.06 }}
          >
            Visual Narrative<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Through a Curator's Lens</span>
          </h2>
          <p className="text-[var(--text-muted)] font-normal max-w-2xl mt-3 text-sm sm:text-base leading-relaxed">
            Scroll down to explore each curated film and photography piece, or tap any card to inspect full case studies and media.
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
              onClick={() => setSelectedProject(item)}
              className="absolute inset-0 w-full h-full rounded-[32px] sm:rounded-[44px] overflow-hidden bg-[var(--bg-card)] border border-[var(--accent-border)] shadow-2xl cursor-pointer group [backface-visibility:hidden] [transform:translate3d(0,0,0)] will-change-transform"
            >
              {/* Background Photography */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-[1.6s] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                />
              </div>

              {/* Dark Luxury Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/50 to-black/30 opacity-85 group-hover:opacity-90 transition-opacity duration-500" />

              {/* Content Box */}
              <div className="absolute inset-0 p-6 sm:p-10 md:p-14 flex flex-col justify-between z-10 pointer-events-auto">
                {/* Top Row */}
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="font-black gold-gradient-text text-3xl sm:text-5xl md:text-6xl font-cinzel">
                      {item.num}
                    </span>
                    <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] px-3.5 py-1 rounded-full bg-[var(--bg-surface)]/85 backdrop-blur-md border border-[var(--accent-border)] text-[var(--accent-primary)] font-semibold">
                      {item.year}
                    </span>
                  </div>

                  {/* Top Right Inspect Pill */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedProject(item)
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-surface)]/80 backdrop-blur-xl border border-[var(--accent-border)] hover:bg-[var(--accent-primary)] hover:text-[var(--bg-base)] text-[var(--text-light)] transition-all duration-300 shadow-xl group/btn"
                    aria-label="View Project Case Study"
                  >
                    <span className="text-xs uppercase tracking-wider font-bold hidden sm:inline">Case Study</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </button>
                </div>

                {/* Bottom Row: Metadata & Title */}
                <div className="transform transition-transform duration-500">
                  <div className="inline-block px-3 py-1 rounded-full bg-[var(--bg-card-elevated)]/80 border border-[var(--accent-border)] text-[var(--accent-primary)] text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold mb-2 sm:mb-3">
                    {item.category}
                  </div>
                  <h3 className="font-cinzel text-white font-bold uppercase leading-tight text-2xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight mb-2 sm:mb-3 group-hover:text-[var(--accent-primary)] transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-[var(--text-muted)] font-normal text-xs sm:text-sm md:text-base max-w-xl line-clamp-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Cinematic Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[var(--bg-surface)] border border-[var(--accent-border)] rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-2xl my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-white hover:text-black transition-all cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Media Preview Banner */}
              <div className="relative h-[260px] sm:h-[360px] w-full overflow-hidden bg-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-full object-cover object-center brightness-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] via-transparent to-black/40" />

                <div className="absolute bottom-6 left-6 sm:left-10 right-6 z-10 flex flex-col items-start">
                  <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] px-3.5 py-1 rounded-full bg-[var(--bg-card)]/90 border border-[var(--accent-border)] text-[var(--accent-primary)] font-bold mb-2">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                  <h2 className="font-cinzel text-2xl sm:text-4xl md:text-5xl font-black uppercase text-white tracking-tight">
                    {selectedProject.name}
                  </h2>
                </div>
              </div>

              {/* Modal Body Content */}
              <div className="p-6 sm:p-10 flex flex-col gap-6 text-[var(--text-light)]">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-[var(--accent-primary)] font-bold mb-2">
                    Project Narrative & Direction
                  </h4>
                  <p className="font-normal text-sm sm:text-base leading-relaxed text-[var(--text-muted)]">
                    {selectedProject.fullStory}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                  {/* Gear Kit */}
                  <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--accent-border)]">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold mb-3">
                      <Camera className="w-4 h-4" />
                      <span>Production Kit & Optics</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-light)]">
                      {selectedProject.gear.map((g, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]" />
                          <span>{g}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Deliverables */}
                  <div className="p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--accent-border)]">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold mb-3">
                      <Film className="w-4 h-4" />
                      <span>Client Deliverables</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-light)]">
                      {selectedProject.deliverables.map((d, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10">
                  <div className="text-xs text-[var(--text-muted)]">
                    Interested in a custom cinematic production like this?
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-xl theme-btn"
                  >
                    <span>Commission Similar Project</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ProjectsSection

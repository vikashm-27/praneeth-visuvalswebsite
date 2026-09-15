import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Instagram, Phone } from 'lucide-react'

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Process', href: '#process', id: 'process' },
  { name: 'Services', href: '#services', id: 'services' },
  { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
  { name: 'Contact', href: '#contact', id: 'contact' },
]

const Navbar = () => {
  const [visible, setVisible] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeSection, setActiveSection] = useState<string>('')

  useEffect(() => {
    let ticking = false

    const checkVisibility = () => {
      const heroEl = document.getElementById('hero')
      const isIntroActive = document.body.classList.contains('intro-active')

      if (heroEl) {
        // Appears right here at the Hero page once the 3D tunnel completes
        const rect = heroEl.getBoundingClientRect()
        const hasReachedHero = rect.top <= window.innerHeight * 0.85 && !isIntroActive
        setVisible(hasReachedHero)
        if (!hasReachedHero) {
          setMobileMenuOpen(false)
        }
      } else {
        setVisible(!isIntroActive)
      }
    }

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          checkVisibility()
          const isScrolled = window.scrollY > 30
          setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev))

          // Scroll spy calculation
          const scrollPos = window.scrollY + 200
          for (const link of navLinks) {
            const el = document.getElementById(link.id)
            if (el) {
              const top = el.offsetTop
              const height = el.offsetHeight
              if (scrollPos >= top && scrollPos < top + height) {
                setActiveSection(link.id)
                break
              }
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    // Instantly react to body class changes (when intro completes)
    const observer = new MutationObserver(() => {
      checkVisibility()
    })
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] })

    checkVisibility()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', checkVisibility)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', checkVisibility)
    }
  }, [])

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 transition-[padding] duration-300 pointer-events-none ${
              scrolled ? 'pt-3' : 'pt-5 md:pt-7'
            }`}
          >
            <nav
              className={`pointer-events-auto w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 ${
                scrolled
                  ? 'bg-[var(--bg-surface)]/90 backdrop-blur-2xl border border-[var(--accent-border)] shadow-[0_16px_40px_rgba(0,0,0,0.7)]'
                  : 'bg-[var(--bg-card)]/75 backdrop-blur-xl border border-[var(--accent-border)] shadow-[0_8px_30px_rgba(0,0,0,0.4)]'
              }`}
            >
          {/* Left Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src="https://praneethvisuals.com/gallery-2.jpg"
                alt="Logo"
                decoding="async"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover border border-[var(--accent-border)] group-hover:border-[var(--accent-primary)] transition-all duration-300 shadow-md"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border-2 border-[var(--bg-base)]"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-[var(--text-light)] text-xs sm:text-sm font-bold uppercase tracking-widest group-hover:text-[var(--accent-primary)] transition-colors">
                Praneeth Visuals
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-medium hidden sm:inline-block">
                Atelier • Bookings Open
              </span>
            </div>
          </a>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] px-2 py-1 rounded-full relative">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id
              const isHovered = hoveredIndex === idx
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative px-3.5 lg:px-4 py-1.5 text-xs uppercase tracking-wider font-medium transition-colors duration-200 ${
                    isActive ? 'text-[var(--accent-primary)] font-semibold' : 'text-[var(--text-muted)] hover:text-white'
                  }`}
                >
                  {(isHovered || (isActive && hoveredIndex === null)) && (
                    <motion.div
                      layoutId="navHoverPill"
                      className="absolute inset-0 rounded-full bg-[var(--bg-card-elevated)] border border-[var(--accent-border)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              )
            })}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/praneethvisuals/"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.04] border border-[var(--accent-border)] text-[var(--text-muted)] hover:text-white hover:bg-white/10 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4 text-[var(--accent-primary)]" />
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs uppercase tracking-wider font-bold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-md group theme-btn"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] border border-[var(--accent-border)] text-[var(--text-light)] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </motion.header>
    )}
  </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {visible && mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden rounded-3xl bg-[var(--bg-surface)]/95 backdrop-blur-2xl border border-[var(--accent-border)] p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-cinzel text-xs uppercase tracking-widest text-[var(--accent-primary)] font-semibold">
                  Praneeth Visuals Atelier
                </span>
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-medium flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400"></span> Available
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium uppercase tracking-wider text-[var(--text-light)] hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 text-[var(--accent-primary)]" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 rounded-full py-3 text-xs uppercase tracking-widest font-bold shadow-lg theme-btn"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-center gap-6 pt-1 text-xs text-[var(--text-muted)]">
                  <a
                    href="https://www.instagram.com/praneethvisuals/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://wa.me/919843412140"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar

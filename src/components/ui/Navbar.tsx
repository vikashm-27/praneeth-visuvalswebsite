import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Instagram, Phone } from 'lucide-react'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Process', href: '#process' },
  { name: 'Services', href: '#services' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 transition-all duration-300 pointer-events-none ${
          scrolled ? 'pt-3' : 'pt-5 md:pt-7'
        }`}
      >
        <motion.nav
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`pointer-events-auto w-full max-w-6xl flex items-center justify-between px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-[#140806]/90 backdrop-blur-2xl border border-[#D48E7C]/20 shadow-[0_16px_40px_rgba(0,0,0,0.7)]'
              : 'bg-[#180A08]/65 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_30px_rgba(0,0,0,0.4)]'
          }`}
        >
          {/* Left Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src="https://praneethvisuals.com/gallery-2.jpg"
                alt="Logo"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover border border-[#D48E7C]/30 group-hover:border-[#D48E7C]/70 transition-all duration-300 shadow-md"
              />
              <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border-2 border-[#140806]"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#F5EBE7] text-xs sm:text-sm font-bold uppercase tracking-widest group-hover:text-white transition-colors">
                Praneeth Visuals
              </span>
              <span className="text-[10px] uppercase tracking-wider text-[#E2A995] font-medium hidden sm:inline-block">
                Atelier • Bookings Open
              </span>
            </div>
          </a>

          {/* Center Links (Desktop) */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.06] px-2 py-1 rounded-full relative">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative px-4 py-1.5 text-xs lg:text-sm uppercase tracking-wider font-medium text-[#D7C7C2] hover:text-white transition-colors duration-200"
              >
                {hoveredIndex === idx && (
                  <motion.div
                    layoutId="navHoverPill"
                    className="absolute inset-0 rounded-full bg-[#351510]/80 border border-[#D48E7C]/30"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          {/* Right Action */}
          <div className="flex items-center gap-3">
            <a
              href="https://www.instagram.com/praneethvisuals/"
              target="_blank"
              rel="noreferrer"
              className="hidden lg:flex items-center justify-center w-8 h-8 rounded-full bg-white/[0.04] border border-white/10 text-[#D7C7C2] hover:text-white hover:bg-white/15 transition-all"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs uppercase tracking-wider font-bold text-[#140806] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-md group"
              style={{
                background: 'linear-gradient(135deg, #FFF0EC 0%, #F5D2C7 50%, #E2A995 100%)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                boxShadow: '0 4px 18px rgba(226, 169, 149, 0.35)',
              }}
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.08] border border-white/15 text-[#E6EDF3] hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden rounded-3xl bg-[#180A08]/95 backdrop-blur-2xl border border-[#D48E7C]/25 p-6 shadow-2xl overflow-hidden"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs uppercase tracking-widest text-[#E2A995] font-semibold">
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
                    className="flex items-center justify-between py-2.5 px-3 rounded-xl text-base font-medium uppercase tracking-wider text-[#E6DDD9] hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 opacity-50 text-[#E2A995]" />
                  </a>
                ))}
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 rounded-full py-3 text-xs uppercase tracking-widest font-bold text-[#140806] shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #FFF0EC 0%, #F5D2C7 50%, #E2A995 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.6)',
                  }}
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-center gap-6 pt-1 text-xs text-[#D7C7C2]">
                  <a
                    href="https://www.instagram.com/praneethvisuals/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#E2A995]" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://wa.me/919843412140"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E2A995]" />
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

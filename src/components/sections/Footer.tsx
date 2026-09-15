import { Instagram, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[var(--bg-base)] border-t border-[var(--accent-border)] px-5 sm:px-8 md:px-12 py-10 sm:py-14 text-[var(--text-muted)] transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <img
            src="https://praneethvisuals.com/gallery-2.jpg"
            alt="Praneeth Visuals Logo"
            loading="lazy"
            decoding="async"
            className="h-9 w-9 rounded-full object-cover border border-[var(--accent-border)] shadow-md"
          />
          <div className="flex flex-col">
            <span className="font-cinzel text-white text-xs font-bold uppercase tracking-widest">
              Praneeth Visuals Atelier
            </span>
            <span className="text-[10px] uppercase tracking-wider text-[var(--accent-primary)] font-medium">
              Cinematic Production Studio
            </span>
          </div>
        </div>

        {/* Center: Social Links */}
        <div className="flex items-center gap-8">
          <a
            href="https://www.instagram.com/praneethvisuals/"
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-widest text-[var(--text-light)]/80 hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2"
          >
            <Instagram className="w-4 h-4 text-[var(--accent-primary)]" />
            <span>Instagram</span>
          </a>
          <a
            href="https://wa.me/919843412140"
            target="_blank"
            rel="noreferrer"
            className="text-xs uppercase tracking-widest text-[var(--text-light)]/80 hover:text-[var(--accent-primary)] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href="mailto:hello@praneethvisuals.com"
            className="text-xs uppercase tracking-widest text-[var(--text-light)]/80 hover:text-[var(--accent-primary)] transition-colors hidden sm:inline"
          >
            hello@praneethvisuals.com
          </a>
        </div>

        {/* Right: Copyright & Back to Top */}
        <div className="flex items-center gap-6">
          <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]/60">
            © {new Date().getFullYear()} All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full bg-[var(--bg-card)] border border-[var(--accent-border)] text-[var(--accent-primary)] flex items-center justify-center hover:bg-[var(--accent-primary)] hover:text-[var(--bg-base)] transition-all cursor-pointer shadow-md"
            aria-label="Back to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Floating WhatsApp Quick Action */}
      <a
        data-hud="whatsapp-btn"
        href="https://wa.me/919843412140?text=Hello!%20I%20would%20like%20to%20inquire%20about%20your%20photography%20and%20video%20production%20services."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-4 right-4 z-[120] flex h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-[#25D366] shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:-translate-y-1 transition-transform"
      >
        <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white fill-current">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </footer>
  )
}

export default Footer

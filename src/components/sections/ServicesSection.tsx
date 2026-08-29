import FadeIn from '../ui/FadeIn'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const services = [
  {
    num: '01',
    name: 'Video Production',
    desc: 'Elevate your digital presence with high-impact Ads, social media Reels, Corporate films, and comprehensive Event coverage.',
    tags: ['Reels', 'Corporate', 'Commercial Ads', 'Events'],
  },
  {
    num: '02',
    name: 'Photography',
    desc: 'Specialized Product shoots, Lifestyle visuals, and comprehensive Brand photography engineered for timeless impact.',
    tags: ['Product', 'Lifestyle', 'Brand Identity'],
  },
  {
    num: '03',
    name: 'Model Shoots',
    desc: 'Portfolio shoots and high-fashion editorials including casting and full creative direction.',
    tags: ['High Fashion', 'Lookbooks', 'Casting'],
  },
  {
    num: '04',
    name: 'Destination Weddings',
    desc: 'Premium cinematic wedding films for exclusive destination ceremonies worldwide.',
    tags: ['Global Destinations', 'Cinema Film', 'Heritage'],
  },
  {
    num: '05',
    name: 'Baby Shoots',
    desc: 'Newborn and milestone sessions with soft lighting, cozy styling, and gentle direction.',
    tags: ['Newborn', 'Milestones', 'Family Legacy'],
  },
]

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="bg-gradient-to-b from-[var(--bg-surface)] via-[var(--bg-card)] to-[var(--bg-base)] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-12 py-24 sm:py-32 relative z-10 border-t border-[var(--accent-border)] transition-colors duration-500"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-card)]/60 border border-[var(--accent-border)] text-[var(--accent-primary)] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="font-cinzel font-bold">OUR EXPERTISE</span>
          </div>

          <h2
            className="font-cinzel font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 84px)', lineHeight: 1.06 }}
          >
            Expert Services for<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Modern Brands.</span>
          </h2>
          <p className="text-[var(--text-muted)] font-normal max-w-xl mt-4 text-sm sm:text-base leading-relaxed">
            We don't just capture images; we curate visual identities that resonate across the digital landscape through cinematic precision.
          </p>
        </FadeIn>

        <div className="flex flex-col divide-y divide-[var(--accent-border)] border-y border-[var(--accent-border)]">
          {services.map((service, i) => (
            <FadeIn key={service.num} delay={i * 0.08} y={20}>
              <a
                href="#contact"
                className="group flex flex-col md:flex-row md:items-center justify-between py-8 sm:py-10 px-4 sm:px-8 -mx-4 sm:-mx-8 rounded-2xl hover:bg-[var(--bg-card-elevated)]/60 transition-all duration-300 cursor-pointer relative overflow-hidden"
              >
                {/* Left: Number & Title */}
                <div className="flex items-baseline gap-6 sm:gap-10 md:w-[45%]">
                  <span className="font-black gold-gradient-text text-3xl sm:text-5xl md:text-6xl font-cinzel opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                    {service.num}
                  </span>
                  <h3 className="font-cinzel font-bold uppercase text-white group-hover:text-[var(--accent-primary)] transition-colors text-xl sm:text-2xl md:text-3xl tracking-tight">
                    {service.name}
                  </h3>
                </div>

                {/* Center: Description */}
                <div className="mt-4 md:mt-0 md:w-[45%]">
                  <p className="font-normal leading-relaxed text-[var(--text-muted)] text-sm sm:text-base max-w-md group-hover:text-[var(--text-light)] transition-colors">
                    {service.desc}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--bg-surface)] text-[var(--accent-primary)] border border-[var(--accent-border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right: Arrow */}
                <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-[var(--accent-border)] text-white/40 group-hover:border-[var(--accent-primary)] group-hover:text-[var(--accent-primary)] group-hover:bg-[var(--bg-card-elevated)] transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection

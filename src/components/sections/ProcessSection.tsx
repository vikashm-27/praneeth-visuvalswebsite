import FadeIn from '../ui/FadeIn'
import { Sparkles, Compass, Clapperboard, Send } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'Discover',
    icon: Compass,
    desc: 'We align on your story, audience, and visual direction before the first frame is shot with bespoke moodboarding.',
  },
  {
    num: '02',
    title: 'Direct',
    icon: Clapperboard,
    desc: 'From styling to intentional lighting, every production choice is curated on set to match your brand identity.',
  },
  {
    num: '03',
    title: 'Deliver',
    icon: Send,
    desc: 'You receive refined, platform-ready visuals color-graded for both emotional impact and high conversion.',
  },
]

const ProcessSection = () => {
  return (
    <section id="process" className="bg-[var(--bg-base)] relative z-10 px-5 sm:px-8 md:px-12 py-24 sm:py-32 border-t border-[var(--accent-border)] transition-colors duration-500">
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-card)]/60 border border-[var(--accent-border)] text-[var(--accent-primary)] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="font-cinzel font-bold">METHODOLOGY</span>
          </div>

          <h2
            className="font-cinzel font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 84px)', lineHeight: 1.06 }}
          >
            How We Work
          </h2>
          <p className="text-[var(--text-muted)] font-normal max-w-lg mt-4 text-sm sm:text-base">
            A frictionless, high-trust production pipeline from concept to final master export.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <FadeIn key={step.num} delay={i * 0.12} y={30}>
                <div className="h-full p-8 sm:p-10 rounded-[32px] bg-[var(--bg-card)]/70 border border-[var(--accent-border)] backdrop-blur-xl flex flex-col justify-between group hover:border-[var(--accent-primary)] hover:bg-[var(--bg-card-elevated)] transition-all duration-500 shadow-2xl relative overflow-hidden">
                  
                  {/* Top: Step & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-black text-2xl font-cinzel gold-gradient-text opacity-70 group-hover:opacity-100 transition-opacity">
                        {step.num}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-[var(--bg-card-elevated)] border border-[var(--accent-border)] flex items-center justify-center text-[var(--accent-primary)] group-hover:scale-110 group-hover:border-[var(--accent-primary)] transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-white tracking-tight mb-4 group-hover:text-[var(--accent-primary)] transition-colors">
                      {step.title}
                    </h3>

                    <p className="font-normal leading-relaxed text-[var(--text-muted)] text-sm sm:text-base">
                      {step.desc}
                    </p>
                  </div>

                  {/* Subtle accent bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full mt-8 overflow-hidden">
                    <div className="w-0 group-hover:w-full h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] transition-all duration-700 ease-out" />
                  </div>

                </div>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default ProcessSection

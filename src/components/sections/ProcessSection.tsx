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
    <section id="process" className="bg-[#0D0504] relative z-10 px-5 sm:px-8 md:px-12 py-24 sm:py-32 border-t border-[#D48E7C]/15">
      <div className="max-w-6xl mx-auto">
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A110D]/60 border border-[#D48E7C]/25 text-[#E2A995] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span>METHODOLOGY</span>
          </div>

          <h2
            className="font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 110px)', lineHeight: 1 }}
          >
            How We Work
          </h2>
          <p className="text-[#CBBBB6] font-light max-w-lg mt-4 text-sm sm:text-base">
            A frictionless, high-trust production pipeline from concept to final master export.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <FadeIn key={step.num} delay={i * 0.12} y={30}>
                <div className="h-full p-8 sm:p-10 rounded-[32px] bg-[#160806]/70 border border-[#D48E7C]/20 backdrop-blur-xl flex flex-col justify-between group hover:border-[#D48E7C]/50 hover:bg-[#200B08]/90 transition-all duration-500 shadow-2xl relative overflow-hidden">
                  
                  {/* Top: Step & Icon */}
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-black text-2xl font-kanit gold-gradient-text opacity-70 group-hover:opacity-100 transition-opacity">
                        {step.num}
                      </span>
                      <div className="w-12 h-12 rounded-2xl bg-[#2A110D] border border-[#D48E7C]/30 flex items-center justify-center text-[#E2A995] group-hover:scale-110 group-hover:border-[#E2A995] transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight mb-4 group-hover:text-[#F5D2C7] transition-colors">
                      {step.title}
                    </h3>

                    <p className="font-light leading-relaxed text-[#CBBBB6]/85 text-sm sm:text-base">
                      {step.desc}
                    </p>
                  </div>

                  {/* Subtle accent bar */}
                  <div className="w-full h-1 bg-white/5 rounded-full mt-8 overflow-hidden">
                    <div className="w-0 group-hover:w-full h-full bg-gradient-to-r from-[#F5D2C7] to-[#D48E7C] transition-all duration-700 ease-out" />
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

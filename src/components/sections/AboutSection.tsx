import FadeIn from '../ui/FadeIn'
import ContactButton from '../ui/ContactButton'
import { Sparkles, CheckCircle2, Quote } from 'lucide-react'

const values = [
  'Intentional storytelling over template aesthetics',
  'Premium production quality from shoot to final edit',
  'Client collaboration rooted in trust and clarity',
]

const AboutSection = () => {
  return (
    <section id="about" className="min-h-screen relative flex flex-col justify-center px-5 sm:px-8 md:px-12 py-24 sm:py-32 bg-[#0E0605] overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#B86B58]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Top Header */}
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A110D]/60 border border-[#D48E7C]/25 text-[#E2A995] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span>ABOUT PRANEETH VISUALS</span>
          </div>

          <h2
            className="font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 110px)', lineHeight: 1.02 }}
          >
            Modern Frames.<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Timeless Emotion.</span>
          </h2>
          <p className="text-[#CBBBB6] font-light max-w-2xl mt-6 text-base sm:text-lg leading-relaxed">
            We build cinematic visual narratives for weddings, brands, and personalities who care about detail, feeling, and legacy.
          </p>
        </FadeIn>

        {/* 2-Column Grid: Founder Quote Card & Brand Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Founder Card */}
          <FadeIn delay={0.2} y={30} className="lg:col-span-7 h-full">
            <div className="relative h-full rounded-[36px] overflow-hidden bg-[#160806] border border-[#D48E7C]/25 shadow-2xl group flex flex-col justify-end min-h-[420px] sm:min-h-[480px]">
              <img
                src="https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg"
                alt="Praneeth, Founder of Praneeth Visuals"
                className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140604] via-[#140604]/60 to-transparent" />

              <div className="relative z-10 p-6 sm:p-10">
                <div className="inline-flex items-center gap-2 text-[#E2A995] text-xs uppercase tracking-[0.25em] font-semibold mb-2">
                  <Quote className="w-3.5 h-3.5" />
                  <span>FOUNDER & LEAD CINEMATOGRAPHER</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight mb-3">
                  Praneeth
                </h3>
                <p className="text-white/90 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-xl italic">
                  "Each visual should feel like a memory, not just content. That belief shapes every project we take on."
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Right: Direction & Value Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Card 1: Our Direction */}
            <FadeIn delay={0.3} y={30}>
              <div className="p-8 rounded-[32px] bg-[#1A0B09]/80 border border-[#D48E7C]/20 backdrop-blur-xl shadow-xl">
                <h4 className="text-2xl font-bold uppercase text-white tracking-tight mb-3">
                  Our Direction
                </h4>
                <p className="font-light leading-relaxed text-[#CBBBB6]/90 text-sm sm:text-base">
                  Born from a passion for cinematic storytelling, Praneeth Visuals blends artistic composition with strategic thinking. We don't just document moments; we shape visual identities.
                </p>
              </div>
            </FadeIn>

            {/* Card 2: What We Value */}
            <FadeIn delay={0.4} y={30}>
              <div className="p-8 rounded-[32px] bg-[#220D0A]/90 border border-[#D48E7C]/30 backdrop-blur-xl shadow-xl">
                <h4 className="text-2xl font-bold uppercase gold-gradient-text tracking-tight mb-4">
                  What We Value
                </h4>
                <ul className="space-y-3.5 text-sm sm:text-base text-white/90 font-light">
                  {values.map((v, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#E2A995] shrink-0 mt-0.5" />
                      <span>{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

          </div>

        </div>

        {/* Bottom CTA Button */}
        <FadeIn delay={0.5} y={20} className="mt-14 sm:mt-18 flex justify-center">
          <ContactButton text="Start a Project with Praneeth" />
        </FadeIn>

      </div>
    </section>
  )
}

export default AboutSection

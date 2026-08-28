import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const HeroSection = () => {
  return (
    <section className="min-h-screen relative flex items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 overflow-hidden bg-[#0A0403]">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-35 filter brightness-75 contrast-125 scale-105"
        >
          <source
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260407_043131_ebe2f0b5-9acc-4a4f-b2c1-7297f1a3beb9.mp4"
            type="video/mp4"
          />
        </video>
        {/* Luxury gradient overlay so text remains razor-sharp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#160806]/85 via-[#100605]/75 to-[#0A0403]" />
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#B86B58]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-[#7A281E]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Words & Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Badge: PRANEETH VISUALS ATELIER */}
          <FadeIn delay={0.1} y={20}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2A110D]/70 border border-[#D48E7C]/30 backdrop-blur-md mb-6 sm:mb-8 shadow-sm group hover:border-[#D48E7C]/60 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2A995] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-[#E8B4A2]">
                PRANEETH VISUALS ATELIER
              </span>
            </div>
          </FadeIn>

          {/* Main Headline */}
          <FadeIn delay={0.2} y={30}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.75rem] xl:text-[5.2rem] font-bold text-white tracking-tight leading-[1.06]">
              Signature <br className="hidden sm:inline" />
              films <br className="hidden sm:inline" />
              and portraits <br />
              for <span className="gold-gradient-text font-black">bold stories.</span>
            </h1>
          </FadeIn>

          {/* Paragraph */}
          <FadeIn delay={0.35} y={20}>
            <p className="text-[#CBBBB6] font-light text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mt-6 sm:mt-8">
              An editorial approach to production, blending art direction, cinematography, and refined post for a timeless finish.
            </p>
          </FadeIn>

          {/* Dual Action Buttons */}
          <FadeIn delay={0.5} y={20}>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mt-8 sm:mt-10">
              {/* Button 1: EXPLORE WORK */}
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#120807] font-bold text-xs sm:text-sm uppercase tracking-widest px-8 py-4 hover:bg-[#F5D2C7] transition-all duration-300 hover:scale-105 shadow-[0_4px_25px_rgba(245,210,199,0.25)] group"
              >
                <span>EXPLORE WORK</span>
                <Compass className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>

              {/* Button 2: START A PROJECT */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-[#1D0C09]/80 hover:bg-white/[0.08] hover:border-[#D48E7C]/60 text-white font-medium text-xs sm:text-sm uppercase tracking-widest px-8 py-4 transition-all duration-300 hover:scale-105 shadow-md group"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4 text-[#E2A995] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Frame & Studio Notes Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-6 lg:mt-0">
          <FadeIn delay={0.3} y={30} className="w-full max-w-[420px] sm:max-w-[480px] lg:max-w-none relative">
            
            {/* Outer Luxury Frame */}
            <div className="relative p-2.5 sm:p-3.5 rounded-[36px] sm:rounded-[42px] border border-[#D48E7C]/25 bg-[#1C0B08]/50 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              
              {/* Subtle inner border outline */}
              <div className="rounded-[28px] sm:rounded-[34px] overflow-hidden relative aspect-[4/5] bg-[#120705]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                  src="https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg"
                  alt="Praneeth - Cinematic Creator"
                  className="w-full h-full object-cover object-center"
                />

                {/* Subtle vignette/tint on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#150705]/50 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating STUDIO NOTES card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 md:-bottom-8 md:-right-6 z-20 max-w-[270px] sm:max-w-[310px] rounded-2xl bg-[#1D0C09]/95 backdrop-blur-2xl border border-[#D48E7C]/30 p-4 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.7)]"
              >
                <div className="flex items-center gap-1.5 text-[#E2A995] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] mb-1.5">
                  <Sparkles className="w-3 h-3 text-[#E2A995]" />
                  <span>STUDIO NOTES</span>
                </div>
                <p className="text-[#E6DDD9]/90 text-xs sm:text-[13px] font-light leading-relaxed">
                  Intentional lighting, handcrafted color, and a calm on-set experience.
                </p>
              </motion.div>

            </div>
          </FadeIn>
        </div>

      </div>
    </section>
  )
}

export default HeroSection

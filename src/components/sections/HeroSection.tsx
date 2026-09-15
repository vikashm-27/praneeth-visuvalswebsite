import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Sparkles, Compass } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const HeroSection = () => {
  const heroRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.05 }
    )

    if (heroRef.current) {
      observer.observe(heroRef.current)
    }

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="min-h-screen relative flex items-center justify-center pt-28 sm:pt-32 pb-16 sm:pb-24 px-5 sm:px-8 md:px-12 overflow-hidden bg-[var(--bg-base)] transition-colors duration-500"
    >
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none [transform:translate3d(0,0,0)]">
        <video
          ref={videoRef}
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
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-surface)]/85 via-[var(--bg-card)]/75 to-[var(--bg-base)] transition-colors duration-500" />
      </div>

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[var(--accent-glow)] rounded-full blur-[120px] pointer-events-none opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-[var(--accent-glow)] rounded-full blur-[140px] pointer-events-none opacity-40" />

      <div className="w-full max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Words & Content */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Badge: PRANEETH VISUALS ATELIER */}
          <FadeIn delay={0.1} y={20}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-card)]/70 border border-[var(--accent-border)] backdrop-blur-md mb-6 sm:mb-8 shadow-sm group hover:border-[var(--accent-primary)] transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)] animate-pulse" />
              <span className="font-cinzel text-[11px] sm:text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent-primary)]">
                PRANEETH VISUALS ATELIER
              </span>
            </div>
          </FadeIn>

          {/* Main Headline */}
          <FadeIn delay={0.2} y={30}>
            <h1 className="font-cinzel text-4xl sm:text-6xl md:text-7xl lg:text-[4.5rem] xl:text-[5rem] font-bold text-white tracking-tight leading-[1.08]">
              Signature <br className="hidden sm:inline" />
              films <br className="hidden sm:inline" />
              and portraits <br />
              for <span className="gold-gradient-text font-black">bold stories.</span>
            </h1>
          </FadeIn>

          {/* Paragraph */}
          <FadeIn delay={0.35} y={20}>
            <p className="text-[var(--text-muted)] font-normal text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mt-6 sm:mt-8">
              An editorial approach to production, blending art direction, cinematography, and refined post for a timeless finish.
            </p>
          </FadeIn>

          {/* Dual Action Buttons */}
          <FadeIn delay={0.5} y={20}>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mt-8 sm:mt-10">
              {/* Button 1: EXPLORE WORK */}
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full font-bold text-xs sm:text-sm uppercase tracking-widest px-8 py-4 transition-all duration-300 hover:scale-105 shadow-xl group theme-btn"
              >
                <span>EXPLORE WORK</span>
                <Compass className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
              </a>

              {/* Button 2: START A PROJECT */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--bg-card)]/80 hover:bg-[var(--bg-card-elevated)] hover:border-[var(--accent-primary)] text-[var(--text-light)] font-medium text-xs sm:text-sm uppercase tracking-widest px-8 py-4 transition-all duration-300 hover:scale-105 shadow-md group"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--accent-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Right Column: Frame & Studio Notes Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end relative mt-6 lg:mt-0">
          <FadeIn delay={0.3} y={30} className="w-full max-w-[420px] sm:max-w-[480px] lg:max-w-none relative">
            
            {/* Outer Luxury Frame */}
            <div className="relative p-2.5 sm:p-3.5 rounded-[36px] sm:rounded-[42px] border border-[var(--accent-border)] bg-[var(--bg-surface)]/50 backdrop-blur-xl shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              
              {/* Subtle inner border outline */}
              <div className="rounded-[28px] sm:rounded-[34px] overflow-hidden relative aspect-[4/5] bg-[var(--bg-card)]">
                <motion.img
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                  src="https://praneethvisuals.com/PHOTO-2026-03-27-22-30-31.jpg"
                  alt="Praneeth - Cinematic Creator"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />

                {/* Subtle vignette/tint on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating STUDIO NOTES card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                whileHover={{ y: -4 }}
                className="absolute -bottom-6 -right-2 sm:-bottom-8 sm:-right-6 md:-bottom-8 md:-right-6 z-20 max-w-[270px] sm:max-w-[310px] rounded-2xl bg-[var(--bg-card-elevated)]/95 backdrop-blur-2xl border border-[var(--accent-border)] p-4 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.7)]"
              >
                <div className="flex items-center gap-1.5 text-[var(--accent-primary)] text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.25em] mb-1.5">
                  <Sparkles className="w-3 h-3 text-[var(--accent-primary)]" />
                  <span>STUDIO NOTES</span>
                </div>
                <p className="text-[var(--text-light)]/90 text-xs sm:text-[13px] font-normal leading-relaxed">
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

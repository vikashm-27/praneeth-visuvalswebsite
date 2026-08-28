import React, { useState, useEffect, useRef } from 'react'

function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    let interval: ReturnType<typeof setInterval>

    timeout = setTimeout(() => {
      let i = 0
      interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1))
        i++
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(timeout)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}

function MainframeHero() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [buttonsVisible, setButtonsVisible] = useState(false)

  // Typewriter effect
  const typingText = "Crafting visual stories through high-end video production and signature portraits. What are we capturing today?"
  const { displayed, done } = useTypewriter(typingText, 38, 600)

  // Show buttons independently of typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setButtonsVisible(true)
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  // Video scrubbing logic
  const videoRef = useRef<HTMLVideoElement>(null)
  const isSeeking = useRef(false)
  const pendingSeek = useRef<number | null>(null)
  const prevX = useRef<number | null>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const currentX = e.clientX
      if (prevX.current === null) {
        prevX.current = currentX
        return
      }
      
      const delta = currentX - prevX.current
      prevX.current = currentX

      const video = videoRef.current
      if (!video || isNaN(video.duration)) return

      const SENSITIVITY = 0.8
      const timeOffset = (delta / window.innerWidth) * SENSITIVITY * video.duration
      let targetTime = video.currentTime + timeOffset
      targetTime = Math.max(0, Math.min(targetTime, video.duration))

      if (!isSeeking.current) {
        isSeeking.current = true
        video.currentTime = targetTime
      } else {
        pendingSeek.current = targetTime
      }
    }

    const handleSeeked = () => {
      const video = videoRef.current
      if (!video) return
      
      if (pendingSeek.current !== null) {
        const nextTarget = pendingSeek.current
        pendingSeek.current = null
        video.currentTime = nextTarget
      } else {
        isSeeking.current = false
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    const video = videoRef.current
    if (video) {
      video.addEventListener('seeked', handleSeeked)
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (video) {
        video.removeEventListener('seeked', handleSeeked)
      }
    }
  }, [])

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault()
    navigator.clipboard.writeText("919843412140")
  }

  return (
    <>
      {/* Background Video */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        className="fixed inset-0 z-0 w-full h-full object-cover object-[70%_center]"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260815_075403_bdde66c3-c5ad-41ac-ba8f-6a0bc4545c3f.mp4"
      />

      {/* Main UI Overlay */}
      <div className="relative z-10 w-full h-screen flex flex-col justify-end md:justify-center pb-12 md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden pointer-events-none">
        
        {/* Navbar */}
        <nav className="fixed top-0 left-0 w-full z-10 px-5 sm:px-8 py-4 sm:py-5 flex flex-row justify-between items-center pointer-events-auto">
          {/* Logo */}
          <div className="flex flex-row gap-3 items-center">
            <span 
              className="text-white tracking-tight text-[21px] sm:text-[26px]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Praneeth Visuals®
            </span>
            <span className="text-white select-none text-[25px] sm:text-[30px]" style={{ letterSpacing: '-0.02em' }}>
              ✳︎
            </span>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex flex-row text-[23px] text-white">
            <a href="#" className="hover:opacity-60 transition-opacity">About</a>
            <span className="mx-1">,</span>
            <a href="#" className="hover:opacity-60 transition-opacity">Services</a>
            <span className="mx-1">,</span>
            <a href="#" className="hover:opacity-60 transition-opacity">Portfolio</a>
          </div>

          {/* Desktop CTA */}
          <a href="#" className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity">
            Book a shoot
          </a>

          {/* Mobile hamburger */}
          <button 
            className="md:hidden flex flex-col items-center justify-center gap-[5px] w-8 h-8 relative z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
            <div className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <div className={`w-6 h-[2px] bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
          </button>
        </nav>

        {/* Mobile Overlay Menu */}
        <div 
          className={`fixed inset-0 z-[9] bg-black/90 backdrop-blur-md flex flex-col justify-center px-8 gap-8 transition-opacity duration-300 pointer-events-auto ${mobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          style={{ pointerEvents: mobileMenuOpen ? 'auto' : 'none' }}
        >
          <a href="#" className="text-white text-[32px] font-medium" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#" className="text-white text-[32px] font-medium" onClick={() => setMobileMenuOpen(false)}>Services</a>
          <a href="#" className="text-white text-[32px] font-medium" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
          <a href="#" className="text-white text-[32px] font-medium underline underline-offset-2 mt-4" onClick={() => setMobileMenuOpen(false)}>Book a shoot</a>
        </div>

        {/* Hero Content */}
        <div className="w-full max-w-xl pointer-events-auto relative z-10">
          
          {/* Blurred intro label */}
          <div className="pointer-events-none select-none mb-5 sm:mb-6 text-white filter blur-[4px] font-[400] leading-[1.3]" style={{ fontSize: 'clamp(18px, 4vw, 26px)' }}>
            Welcome to Praneeth Visuals Atelier,<br />
            Cinematic films &amp; signature portraits.
          </div>

          {/* Typewriter text */}
          <p className="text-white mb-5 sm:mb-6 font-[400] leading-[1.35] min-h-[54px]" style={{ fontSize: 'clamp(18px, 4vw, 26px)' }}>
            {displayed}
            {!done && <span className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px] animate-blink"></span>}
          </p>

          {/* Action pill buttons */}
          <div 
            className="flex flex-wrap gap-y-1"
            style={{ 
              opacity: buttonsVisible ? 1 : 0, 
              transform: buttonsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease'
            }}
          >
            <a href="#" className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200">
              Start a Project
            </a>
            <a href="#" className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200">
              Explore Portfolio
            </a>
            <a href="#" className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200">
              View Services
            </a>
            <a href="#" onClick={handleCopyEmail} className="inline-flex items-center justify-center bg-transparent text-white border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 gap-2 sm:gap-3 cursor-pointer group">
              <span>WhatsApp: <span className="underline underline-offset-1">919843412140</span></span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-black">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
            </a>
          </div>
          
        </div>
      </div>
    </>
  )
}

export default MainframeHero

import { useState } from 'react'
import { Send, MapPin, Instagram, Sparkles, MessageSquare, Check, Copy, X, Calendar } from 'lucide-react'
import FadeIn from '../ui/FadeIn'
import { motion, AnimatePresence } from 'framer-motion'

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    projectType: 'Video Production',
    budgetRange: '₹35,000 - ₹75,000',
    shootDate: '',
    shootLocation: '',
    message: '',
  })
  const [copied, setCopied] = useState(false)
  const [briefModalOpen, setBriefModalOpen] = useState(false)
  const [compiledMessage, setCompiledMessage] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hello Praneeth! I'm ${formData.fullName}.\n\n🎬 Project: ${formData.projectType}\n💰 Budget: ${formData.budgetRange}\n📅 Timeline: ${formData.shootDate || 'Flexible'}\n📍 Location: ${formData.shootLocation || 'TBD'}\n📧 Email: ${formData.email}\n📞 Phone: ${formData.phoneNumber}\n\nVision Brief:\n${formData.message}`
    
    setCompiledMessage(message)
    const whatsappUrl = `https://wa.me/919843412140?text=${encodeURIComponent(message)}`
    
    // Attempt popup launch
    try {
      window.open(whatsappUrl, '_blank')
    } catch {
      // Handled via modal
    }
    
    setBriefModalOpen(true)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(compiledMessage)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  const inputClasses =
    'w-full bg-[var(--bg-surface)]/70 border-b-2 border-[var(--accent-border)] py-3 px-3.5 text-[var(--text-light)] font-normal text-sm sm:text-base placeholder:text-[var(--text-muted)]/70 focus:border-[var(--accent-primary)] focus:bg-[var(--bg-card-elevated)]/80 focus:outline-none transition-all duration-300 rounded-t-lg'

  return (
    <section id="contact" className="bg-[var(--bg-base)] px-5 sm:px-8 md:px-12 py-24 sm:py-32 relative z-10 border-t border-[var(--accent-border)] transition-colors duration-500">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-card)]/60 border border-[var(--accent-border)] text-[var(--accent-primary)] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span className="font-cinzel font-bold">COMMISSION INQUIRY</span>
          </div>

          <h2
            className="font-cinzel font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.4rem, 6vw, 84px)', lineHeight: 1.06 }}
          >
            Let's Elevate Your<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Brand Together.</span>
          </h2>
          <p className="text-[var(--text-muted)] font-normal max-w-xl mt-4 text-base sm:text-lg leading-relaxed">
            Whether it's a cinematic brand story, fashion campaign, or high-end wedding film, we capture what sets you apart.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left - Contact Form */}
          <FadeIn delay={0.2} y={30} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 p-8 sm:p-12 rounded-[36px] bg-[var(--bg-card)]/90 border border-[var(--accent-border)] shadow-2xl backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    name="fullName"
                    placeholder="Your name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    name="phoneNumber"
                    placeholder="+91 00000 00000"
                    required
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="email" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="hello@company.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="projectType" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Project Type *
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`${inputClasses} cursor-pointer`}
                  >
                    <option value="Video Production" className="bg-[var(--bg-surface)] text-white">Video Production (Ad / Corporate)</option>
                    <option value="Photography" className="bg-[var(--bg-surface)] text-white">Editorial & Brand Photography</option>
                    <option value="Models / Casting" className="bg-[var(--bg-surface)] text-white">Fashion & Lookbook Shoots</option>
                    <option value="Destination Wedding" className="bg-[var(--bg-surface)] text-white">Cinematic Destination Wedding</option>
                    <option value="Baby Shoots" className="bg-[var(--bg-surface)] text-white">Newborn & Milestone Portraits</option>
                    <option value="Social Media Content" className="bg-[var(--bg-surface)] text-white">Social Media Reels & Content</option>
                  </select>
                </div>
              </div>

              {/* Added Project Timeline & Location for lead qualification */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="shootDate" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Estimated Date / Month
                  </label>
                  <div className="relative">
                    <input
                      id="shootDate"
                      type="text"
                      name="shootDate"
                      placeholder="e.g. October 2026 or Flexible"
                      value={formData.shootDate}
                      onChange={handleChange}
                      className={inputClasses}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="shootLocation" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                    Shoot Location / City
                  </label>
                  <input
                    id="shootLocation"
                    type="text"
                    name="shootLocation"
                    placeholder="e.g. Mumbai, Goa, London"
                    value={formData.shootLocation}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="budgetRange" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                  Budget Range *
                </label>
                <select
                  id="budgetRange"
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className={`${inputClasses} cursor-pointer`}
                >
                  <option value="₹15,000 - ₹35,000" className="bg-[var(--bg-surface)] text-white">₹15,000 - ₹35,000 (Emerging Project)</option>
                  <option value="₹35,000 - ₹75,000" className="bg-[var(--bg-surface)] text-white">₹35,000 - ₹75,000 (Standard Commercial)</option>
                  <option value="₹75,000 - ₹1,50,000" className="bg-[var(--bg-surface)] text-white">₹75,000 - ₹1,50,000 (Signature Production)</option>
                  <option value="₹1,50,000+" className="bg-[var(--bg-surface)] text-white">₹1,50,000+ (Full Destination / Agency Campaign)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-wider text-[var(--accent-primary)] font-bold block mb-1">
                  Message / Vision Brief *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your story, timeline, visual references, deliverables..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="mt-4 flex items-center justify-center gap-3 rounded-full py-4 px-10 text-xs sm:text-sm font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xl theme-btn"
              >
                <span>Submit & Generate Brief</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </FadeIn>

          {/* Right - Studio Info & Direct Access */}
          <FadeIn delay={0.3} y={30} className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Studio Image Card */}
            <div className="relative overflow-hidden rounded-[32px] bg-[var(--bg-card)] border border-[var(--accent-border)] shadow-xl group aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <img
                src="https://praneethvisuals.com/IMG_1425.jpg"
                alt="Studio Atmosphere"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)] via-[var(--bg-base)]/50 to-transparent p-7 flex flex-col justify-end">
                <p className="text-xs uppercase tracking-[0.25em] text-[var(--accent-primary)] font-semibold mb-1">
                  CURATED PRODUCTION
                </p>
                <h3 className="font-cinzel text-2xl font-bold uppercase text-white tracking-tight">
                  The Digital Curator
                </h3>
              </div>
            </div>

            {/* Quick Action Grid: WhatsApp & Instagram */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="https://wa.me/919843412140?text=Hello!%20I%20would%20like%20to%20inquire%20about%20your%20photography%20and%20video%20production%20services."
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--accent-border)] hover:border-emerald-500/50 hover:bg-[var(--bg-card-elevated)] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-1">
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                  <span>WhatsApp</span>
                </div>
                <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                  Chat Directly ➜
                </p>
              </a>

              <a
                href="https://www.instagram.com/praneethvisuals/"
                target="_blank"
                rel="noreferrer"
                className="p-6 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--accent-border)] hover:border-rose-500/50 hover:bg-[var(--bg-card-elevated)] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-primary)] mb-1">
                  <Instagram className="w-3.5 h-3.5 text-rose-400" />
                  <span>Instagram</span>
                </div>
                <p className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors">
                  @praneethvisuals
                </p>
              </a>
            </div>

            {/* Studio Presence Card */}
            <div className="p-7 rounded-2xl bg-[var(--bg-card-elevated)]/90 border-l-4 border-[var(--accent-primary)] border border-[var(--accent-border)] shadow-xl">
              <div className="flex items-center gap-2 text-[var(--accent-primary)] text-xs uppercase tracking-widest font-bold mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>STUDIO PRESENCE</span>
              </div>
              <p className="font-normal text-sm sm:text-base text-[var(--text-light)]/90 leading-relaxed">
                Available for international assignments, destination weddings, and luxury brand commissions worldwide with a bespoke production pipeline.
              </p>
            </div>

          </FadeIn>

        </div>

      </div>

      {/* Brief Confirmation & Fallback Modal (Protects against popup blockers) */}
      <AnimatePresence>
        {briefModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBriefModalOpen(false)}
            className="fixed inset-0 z-[160] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--accent-border)] rounded-3xl p-6 sm:p-8 shadow-2xl text-[var(--text-light)]"
            >
              <button
                onClick={() => setBriefModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 text-white transition-all cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-emerald-400 text-xs uppercase tracking-widest font-bold mb-2">
                <Check className="w-4 h-4" />
                <span>Brief Generated Successfully</span>
              </div>

              <h3 className="font-cinzel text-xl sm:text-2xl font-bold uppercase text-white mb-2">
                Connecting with Praneeth
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-muted)] mb-4">
                If your browser blocked the WhatsApp tab, click below to open chat or copy your prepared project brief.
              </p>

              {/* Brief Box */}
              <div className="p-4 rounded-xl bg-[var(--bg-card)] border border-[var(--accent-border)] mb-5 max-h-44 overflow-y-auto font-mono text-xs text-[var(--text-light)]/90 whitespace-pre-wrap">
                {compiledMessage}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/919843412140?text=${encodeURIComponent(compiledMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs uppercase tracking-widest font-bold theme-btn text-center"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                </a>

                <button
                  onClick={handleCopy}
                  className="flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[var(--bg-card-elevated)] border border-[var(--accent-border)] hover:border-[var(--accent-primary)] text-xs uppercase tracking-widest font-bold text-white transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Copied Brief!' : 'Copy Brief'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default ContactFormSection

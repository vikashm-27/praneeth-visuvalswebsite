import { useState } from 'react'
import { Send, Phone, Mail, MapPin, Instagram, Sparkles, MessageSquare } from 'lucide-react'
import FadeIn from '../ui/FadeIn'

const ContactFormSection = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    projectType: 'Video Production',
    budgetRange: '₹35,000 - ₹75,000',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = `Hello Praneeth! I'm ${formData.fullName}.\n\nProject Type: ${formData.projectType}\nBudget Range: ${formData.budgetRange}\nEmail: ${formData.email}\nPhone: ${formData.phoneNumber}\n\nVision / Brief: ${formData.message}`
    const whatsappUrl = `https://wa.me/919843412140?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
  }

  const inputClasses =
    'w-full bg-[#180A08]/60 border-b-2 border-[#D48E7C]/20 py-3.5 px-3 text-[#F5EBE7] font-light text-sm sm:text-base placeholder:text-[#CBBBB6]/35 focus:border-[#E2A995] focus:bg-[#25100C]/70 focus:outline-none transition-all duration-300 rounded-t-lg'

  return (
    <section id="contact" className="bg-[#0A0403] px-5 sm:px-8 md:px-12 py-24 sm:py-32 relative z-10 border-t border-[#D48E7C]/15">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <FadeIn delay={0} y={30} className="flex flex-col items-center mb-16 sm:mb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2A110D]/60 border border-[#D48E7C]/25 text-[#E2A995] text-[11px] font-semibold uppercase tracking-[0.25em] mb-4">
            <Sparkles className="w-3 h-3" />
            <span>COMMISSION INQUIRY</span>
          </div>

          <h2
            className="font-black uppercase text-center hero-heading tracking-tight"
            style={{ fontSize: 'clamp(2.8rem, 8vw, 110px)', lineHeight: 1.05 }}
          >
            Let's Elevate Your<br className="hidden sm:inline" />
            <span className="gold-gradient-text"> Brand Together.</span>
          </h2>
          <p className="text-[#CBBBB6] font-light max-w-xl mt-4 text-base sm:text-lg leading-relaxed">
            Whether it's a cinematic brand story or high-end photography, we capture what sets you apart.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left - Contact Form */}
          <FadeIn delay={0.2} y={30} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-6 p-8 sm:p-12 rounded-[36px] bg-[#160806]/85 border border-[#D48E7C]/25 shadow-2xl backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                    Full Name *
                  </label>
                  <input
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
                  <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                    Phone Number *
                  </label>
                  <input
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
                  <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                    Email Address *
                  </label>
                  <input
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
                  <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                    Project Type *
                  </label>
                  <select
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className={`${inputClasses} cursor-pointer`}
                  >
                    <option value="Video Production" className="bg-[#140806] text-white">Video Production</option>
                    <option value="Photography" className="bg-[#140806] text-white">Photography</option>
                    <option value="Models / Casting" className="bg-[#140806] text-white">Models / Casting</option>
                    <option value="Destination Wedding" className="bg-[#140806] text-white">Destination Wedding</option>
                    <option value="Baby Shoots" className="bg-[#140806] text-white">Baby Shoots</option>
                    <option value="Social Media Content" className="bg-[#140806] text-white">Social Media Content</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                  Budget Range *
                </label>
                <select
                  name="budgetRange"
                  value={formData.budgetRange}
                  onChange={handleChange}
                  className={`${inputClasses} cursor-pointer`}
                >
                  <option value="₹15,000 - ₹35,000" className="bg-[#140806] text-white">₹15,000 - ₹35,000 (Emerging Project)</option>
                  <option value="₹35,000 - ₹75,000" className="bg-[#140806] text-white">₹35,000 - ₹75,000 (Standard Commercial)</option>
                  <option value="₹75,000 - ₹1,50,000" className="bg-[#140806] text-white">₹75,000 - ₹1,50,000 (Signature Production)</option>
                  <option value="₹1,50,000+" className="bg-[#140806] text-white">₹1,50,000+ (Full Destination / Agency Campaign)</option>
                </select>
              </div>

              <div>
                <label className="text-xs uppercase tracking-wider text-[#E2A995] font-semibold block mb-1">
                  Message / Vision Brief *
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your story, timeline, locations..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="mt-4 flex items-center justify-center gap-3 rounded-full py-4 px-10 text-xs sm:text-sm font-bold uppercase tracking-widest text-[#140806] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-xl"
                style={{
                  background: 'linear-gradient(135deg, #FFF0EC 0%, #F5D2C7 50%, #E2A995 100%)',
                  boxShadow: '0 8px 30px rgba(226, 169, 149, 0.4)',
                  border: '1px solid rgba(255, 255, 255, 0.7)',
                }}
              >
                <span>{submitted ? 'Connecting via WhatsApp...' : 'Request a Quote'}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          </FadeIn>

          {/* Right - Studio Info & Direct Access */}
          <FadeIn delay={0.3} y={30} className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Studio Image & The Digital Curator Card */}
            <div className="relative overflow-hidden rounded-[32px] bg-[#160806] border border-[#D48E7C]/25 shadow-xl group aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
              <img
                src="https://praneethvisuals.com/IMG_1425.jpg"
                alt="Studio Atmosphere"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140604] via-[#140604]/50 to-transparent p-7 flex flex-col justify-end">
                <p className="text-xs uppercase tracking-[0.25em] text-[#E2A995] font-semibold mb-1">
                  CURATED PRODUCTION
                </p>
                <h3 className="text-2xl font-bold uppercase text-white tracking-tight">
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
                className="p-6 rounded-2xl bg-[#1A0B09]/80 border border-[#D48E7C]/20 hover:border-emerald-500/50 hover:bg-[#1E120A] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E2A995] mb-1">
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
                className="p-6 rounded-2xl bg-[#1A0B09]/80 border border-[#D48E7C]/20 hover:border-rose-500/50 hover:bg-[#1E120A] transition-all group"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#E2A995] mb-1">
                  <Instagram className="w-3.5 h-3.5 text-rose-400" />
                  <span>Instagram</span>
                </div>
                <p className="text-lg font-bold text-white group-hover:text-rose-400 transition-colors">
                  @praneethvisuals
                </p>
              </a>
            </div>

            {/* Studio Presence Card */}
            <div className="p-7 rounded-2xl bg-[#220D0A]/90 border-l-4 border-[#E2A995] border border-[#D48E7C]/20 shadow-xl">
              <div className="flex items-center gap-2 text-[#E2A995] text-xs uppercase tracking-widest font-bold mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>STUDIO PRESENCE</span>
              </div>
              <p className="font-light text-sm sm:text-base text-[#E6DDD9]/90 leading-relaxed">
                Available for international assignments and luxury destination shoots worldwide with a bespoke production pipeline.
              </p>
            </div>

          </FadeIn>

        </div>

      </div>
    </section>
  )
}

export default ContactFormSection

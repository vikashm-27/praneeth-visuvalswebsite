import { ThemeProvider } from './context/ThemeContext'
import SmoothScroll from './components/ui/SmoothScroll'
import ThemeSwitcher from './components/ui/ThemeSwitcher'
import Navbar from './components/ui/Navbar'
import Scene from './components/ui/Scene'
import TunnelIntro from './components/sections/TunnelIntro'
import HeroSection from './components/sections/HeroSection'
import MetricsSection from './components/sections/MetricsSection'
import MarqueeSection from './components/sections/MarqueeSection'
import AboutSection from './components/sections/AboutSection'
import ProcessSection from './components/sections/ProcessSection'
import ServicesSection from './components/sections/ServicesSection'
import ProjectsSection from './components/sections/ProjectsSection'
import ContactFormSection from './components/sections/ContactFormSection'
import Footer from './components/sections/Footer'

function App() {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <div
          className="font-sans text-[var(--text-light)] relative min-h-screen transition-colors duration-500 bg-[var(--bg-base)]"
        >
          {/* Section 01: Pinned 3D Typography Tunnel Intro with two stacked layers: PRANEETH / VISUALS (2 scroll steps) */}
          <Scene viewports={2.0}>
            <TunnelIntro line1="PRANEETH" line2="VISUALS" />
          </Scene>

          {/* Floating Glass HUD Navbar (fades in as intro completes) */}
          <Navbar />

          {/* Section 02: Atelier Hero Section with Ambient Video Background */}
          <HeroSection />

          {/* Section 03: Brand Credibility Metrics */}
          <MetricsSection />

          {/* Section 04: Visual Showcase Infinite Marquee */}
          <MarqueeSection />

          {/* Section 05: Atelier About & Founder Philosophy */}
          <AboutSection />

          {/* Section 06: 3-Step Production Methodology */}
          <ProcessSection />

          {/* Section 07: Core Disciplines & Services */}
          <ServicesSection />

          {/* Section 08: Curated Portfolio Case Studies (Skiper17 GSAP Stacking) */}
          <ProjectsSection />

          {/* Section 09: Commission Inquiry & WhatsApp Suite */}
          <ContactFormSection />

          {/* Section 10: Atelier Footer */}
          <Footer />

          {/* Luxury Color Theme Switcher HUD */}
          <ThemeSwitcher />
        </div>
      </SmoothScroll>
    </ThemeProvider>
  )
}

export default App

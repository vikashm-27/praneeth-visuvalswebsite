import { ThemeProvider } from './context/ThemeContext'
import ThemeSwitcher from './components/ui/ThemeSwitcher'
import Navbar from './components/ui/Navbar'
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
      <div style={{ overflowX: 'clip' }} className="font-sans text-[var(--text-light)] relative min-h-screen transition-colors duration-500">
        <Navbar />
        <HeroSection />
        <MetricsSection />
        <MarqueeSection />
        <AboutSection />
        <ProcessSection />
        <ServicesSection />
        <ProjectsSection />
        <ContactFormSection />
        <Footer />
        <ThemeSwitcher />
      </div>
    </ThemeProvider>
  )
}

export default App

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export type ThemeId = 'atelier' | 'gold' | 'cyber' | 'emerald' | 'mono'

export interface ThemeOption {
  id: ThemeId
  name: string
  label: string
  vibe: string
  colors: [string, string, string] // [bg, accent, secondary]
}

export const themeOptions: ThemeOption[] = [
  {
    id: 'atelier',
    name: 'Atelier Rose',
    label: 'Espresso & Rose Gold',
    vibe: 'Warm Editorial & Kinfolk Heritage',
    colors: ['#0E0706', '#E2A995', '#D48E7C'],
  },
  {
    id: 'gold',
    name: 'Imperial Gold',
    label: 'Obsidian & 24K Gold',
    vibe: 'Oscar Cinema & Golden Hour',
    colors: ['#080808', '#E6CA65', '#C5A059'],
  },
  {
    id: 'cyber',
    name: 'Midnight Cinema',
    label: 'Cosmic Slate & Azure',
    vibe: 'Sci-Fi Film & Hollywood IMAX',
    colors: ['#040711', '#38BDF8', '#0284C7'],
  },
  {
    id: 'emerald',
    name: 'Emerald Reserve',
    label: 'Deep Jade & Tuscan Bronze',
    vibe: 'Hasselblad Heritage & Leica Nature',
    colors: ['#040D0A', '#4ADE80', '#22C55E'],
  },
  {
    id: 'mono',
    name: 'Haute Mono',
    label: 'Pitch Black & Titanium',
    vibe: 'Minimalist Editorial & Vogue B&W',
    colors: ['#000000', '#FFFFFF', '#9CA3AF'],
  },
]

interface ThemeContextType {
  currentTheme: ThemeId
  setTheme: (theme: ThemeId) => void
  themeDetails: ThemeOption
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('pv_theme') as ThemeId
    return saved && themeOptions.some((t) => t.id === saved) ? saved : 'atelier'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme)
    localStorage.setItem('pv_theme', currentTheme)
  }, [currentTheme])

  const themeDetails = themeOptions.find((t) => t.id === currentTheme) || themeOptions[0]

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: setCurrentTheme, themeDetails }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

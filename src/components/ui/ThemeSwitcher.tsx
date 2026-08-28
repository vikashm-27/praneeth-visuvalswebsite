import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palette, Check, Sparkles } from 'lucide-react'
import { useTheme, themeOptions, ThemeId } from '../../context/ThemeContext'

const ThemeSwitcher = () => {
  const { currentTheme, setTheme, themeDetails } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 left-6 z-[130] flex flex-col items-start font-kanit">
      {/* Palette Selector Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 p-4 rounded-3xl bg-[#121212]/95 backdrop-blur-2xl border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] w-[300px] sm:w-[340px]"
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/90 font-bold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Select Color Palette</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider text-white/50">
                UI/UX Pro Max
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {themeOptions.map((theme) => {
                const isActive = currentTheme === theme.id
                return (
                  <button
                    key={theme.id}
                    onClick={() => setTheme(theme.id as ThemeId)}
                    className={`w-full flex items-center justify-between p-2.5 rounded-2xl transition-all duration-300 text-left group cursor-pointer ${
                      isActive
                        ? 'bg-white/15 border border-white/30 shadow-md'
                        : 'bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {/* Color Preview Orbs */}
                      <div className="flex items-center -space-x-1.5 shrink-0">
                        <span
                          className="w-4 h-4 rounded-full border border-black/40 shadow-sm"
                          style={{ backgroundColor: theme.colors[0] }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-black/40 shadow-sm"
                          style={{ backgroundColor: theme.colors[1] }}
                        />
                        <span
                          className="w-4 h-4 rounded-full border border-black/40 shadow-sm"
                          style={{ backgroundColor: theme.colors[2] }}
                        />
                      </div>

                      <div className="flex flex-col">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider transition-colors ${
                            isActive ? 'text-white' : 'text-white/80 group-hover:text-white'
                          }`}
                        >
                          {theme.name}
                        </span>
                        <span className="text-[10px] text-white/50 font-light">
                          {theme.label}
                        </span>
                      </div>
                    </div>

                    {isActive && (
                      <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="mt-3 pt-2.5 border-t border-white/10 text-center">
              <p className="text-[10px] text-white/40 italic">
                Active Vibe: {themeDetails.vibe}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Pill */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#141414]/90 backdrop-blur-xl border border-white/20 text-white shadow-2xl hover:border-white/40 transition-all cursor-pointer group"
      >
        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-white/10 group-hover:bg-white/20 transition-colors">
          <Palette className="w-3.5 h-3.5 text-white" />
        </div>
        <div className="flex flex-col items-start text-left">
          <span className="text-[11px] font-bold uppercase tracking-widest leading-none">
            {themeDetails.name}
          </span>
          <span className="text-[9px] text-white/50 uppercase tracking-wider leading-none mt-0.5">
            Switch Palette
          </span>
        </div>
      </motion.button>
    </div>
  )
}

export default ThemeSwitcher

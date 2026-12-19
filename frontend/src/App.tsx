import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Resume from './pages/Resume'
import { useAppStore } from './store/useAppStore'
import React, { useEffect } from 'react'
import { useMotionValue, useSpring, motion } from 'framer-motion'
import ContextualGuide from './components/ui/ContextualGuide'
import CommandPalette from './components/ui/CommandPalette'
import { Moon, Sun, Command } from 'lucide-react'
import { Link } from 'react-router-dom'

import Scene from './components/3d/Scene'

// Custom SVG Brand Icons since they are not included in newer lucide-react versions
const Github = ({ size = 24, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
)

const Linkedin = ({ size = 24, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
)

const Leetcode = ({ size = 24, ...props }: { size?: number } & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
)

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence } from 'framer-motion'

// NavBar with proper glass styling, theme toggle, and macOS status-bar style auto-reveal on top hover
const NavBar = () => {
  const { theme, toggleTheme, setCommandOpen } = useAppStore()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      // 1. Show navbar when near top
      if (currentScrollY < 20) {
        setVisible(true)
      } 
      // 2. Hide when scrolling down past 50px
      else if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setVisible(false)
      } 
      // 3. Show when scrolling up
      else if (currentScrollY < lastScrollY) {
        setVisible(true)
      }
      setLastScrollY(currentScrollY)
    }

    const handleMouseMove = (e: MouseEvent) => {
      // Desktop top edge hover detection (if cursor is within top 40px of screen)
      if (e.clientY <= 40) {
        setVisible(true)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [lastScrollY])

  return (
    <>
      <motion.nav 
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -90 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-3 sm:py-3.5 flex justify-between items-center border-b shadow-sm"
        style={{ 
          backgroundColor: 'var(--navbar-bg)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderColor: 'var(--glass-border)'
        }}
      >
        {/* Brand Logo / Home indicator */}
        <Link 
          to="/" 
          className="text-lg font-black tracking-tight flex items-center gap-2 hover:opacity-80 transition-opacity"
          style={{ color: 'var(--text-main)' }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          <span>Pratik Parihar</span>
        </Link>

        {/* Mobile Left: Hamburger */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open menu"
            className="w-10 h-10 flex items-center justify-center rounded-full border transition-all hover:scale-105 hover:bg-accent/10 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            <Menu size={18} />
          </button>
        </div>

        {/* Right Nav Items: Uniform 40px (h-10) Height Buttons */}
        <div className="hidden md:flex gap-2.5 items-center">
          <a 
            href="/resume.pdf" 
            target="_blank"
            rel="noreferrer"
            className="h-10 px-5 rounded-full border text-sm font-bold flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            Resume
          </a>
          <a 
            href="#contact" 
            className="h-10 px-5 rounded-full border text-sm font-bold flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            Contact Me
          </a>
          
          <button 
            onClick={() => setCommandOpen(true)}
            aria-label="Open Command Palette"
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            <Command size={18} />
          </button>

          <a 
            href="https://github.com/PratikParihar24/" 
            target="_blank" 
            rel="noreferrer"
            aria-label="GitHub"
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            <Github size={18} />
          </a>
          <a 
            href="https://www.linkedin.com/in/pratik-parihar-892a022a0/" 
            target="_blank" 
            rel="noreferrer"
            aria-label="LinkedIn"
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            <Linkedin size={18} />
          </a>
          <a 
            href="https://leetcode.com/u/Pratik_Parihar24/" 
            target="_blank" 
            rel="noreferrer"
            aria-label="LeetCode"
            title="LeetCode Profile"
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            <Leetcode size={18} />
          </a>
          <button 
            onClick={toggleTheme} 
            aria-label="Toggle dark mode"
            className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105 hover:bg-accent/10 active:scale-95 cursor-pointer"
            style={{ 
              backgroundColor: 'var(--surface-color)', 
              borderColor: 'var(--glass-border)',
              color: 'var(--text-main)' 
            }}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex md:hidden"
          >
            {/* Glassmorphism Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/20 dark:bg-black/40 backdrop-blur-md"
            />
            
            {/* Sidebar */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-[80vw] max-w-[280px] h-full border-r shadow-2xl flex flex-col p-5 sm:p-6 gap-6"
              style={{ 
                backgroundColor: 'var(--navbar-bg)',
                backdropFilter: 'blur(16px)',
                WebkitBackdropFilter: 'blur(16px)',
                borderColor: 'var(--glass-border)',
              }}
            >
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full border self-start transition-all hover:scale-105 hover:bg-accent/10 cursor-pointer"
                style={{ 
                  backgroundColor: 'var(--surface-color)', 
                  borderColor: 'var(--glass-border)',
                  color: 'var(--text-main)' 
                }}
              >
                <X size={18} />
              </button>
              
              <div className="flex flex-col gap-4 mt-4">
                <a 
                  href="/resume.pdf" 
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 flex items-center justify-center rounded-xl border text-sm font-bold transition-all hover:bg-accent/10 cursor-pointer"
                  style={{ 
                    backgroundColor: 'var(--surface-color)', 
                    borderColor: 'var(--glass-border)',
                    color: 'var(--text-main)' 
                  }}
                >
                  Resume (PDF)
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 flex items-center justify-center rounded-xl border text-sm font-bold transition-all hover:bg-accent/10 cursor-pointer"
                  style={{ 
                    backgroundColor: 'var(--surface-color)', 
                    borderColor: 'var(--glass-border)',
                    color: 'var(--text-main)' 
                  }}
                >
                  Contact Me
                </a>
                <button 
                  onClick={() => {
                    setCommandOpen(true)
                    setIsMobileMenuOpen(false)
                  }}
                  className="px-4 py-3 flex items-center justify-between rounded-xl border text-sm font-bold transition-all hover:bg-accent/10 cursor-pointer"
                  style={{ 
                    backgroundColor: 'var(--surface-color)', 
                    borderColor: 'var(--glass-border)',
                    color: 'var(--text-main)' 
                  }}
                >
                  <span>Search Menu</span>
                  <Command size={18} className="text-secondary" />
                </button>
              </div>

              {/* Mobile Social Links */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t" style={{ borderColor: 'var(--glass-border)' }}>
                <a 
                  href="https://github.com/PratikParihar24/" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--glass-border)', color: 'var(--text-main)' }}
                >
                  <Github size={18} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/pratik-parihar-892a022a0/" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--glass-border)', color: 'var(--text-main)' }}
                >
                  <Linkedin size={18} />
                </a>
                <a 
                  href="https://leetcode.com/u/Pratik_Parihar24/" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="LeetCode"
                  className="w-10 h-10 rounded-full border flex items-center justify-center transition-all hover:scale-105"
                  style={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--glass-border)', color: 'var(--text-main)' }}
                >
                  <Leetcode size={18} />
                </a>
                <button 
                  onClick={toggleTheme} 
                  aria-label="Toggle dark mode"
                  className="w-10 h-10 rounded-full border flex items-center justify-center ml-auto transition-all hover:scale-105"
                  style={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--glass-border)', color: 'var(--text-main)' }}
                >
                  {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}


function AmbientFlashlight() {
  const theme = useAppStore(state => state.theme)
  const mouseX = useMotionValue(-1000)
  const mouseY = useMotionValue(-1000)

  // Smooth springs for cursor movement
  const springX = useSpring(mouseX, { stiffness: 120, damping: 25 })
  const springY = useSpring(mouseY, { stiffness: 120, damping: 25 })

  useEffect(() => {
    let frameId: number
    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(frameId)
      frameId = requestAnimationFrame(() => {
        // Offset by half of flashlight width (400px / 2 = 200px)
        const radius = 250
        mouseX.set(e.clientX - radius)
        mouseY.set(e.clientY - radius)
      })
    }
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(frameId)
    }
  }, [mouseX, mouseY])

  // In light mode, rgba(22, 163, 74, 0.22) with blend mode multiply/screen gives a vibrant, visible green aura.
  // In dark mode, rgba(34, 197, 94, 0.18) gives a clean neon glow.
  const gradient = theme === 'light'
    ? 'radial-gradient(circle, rgba(22, 163, 74, 0.22) 0%, rgba(34, 197, 94, 0.12) 40%, transparent 70%)'
    : 'radial-gradient(circle, rgba(34, 197, 94, 0.20) 0%, rgba(34, 197, 94, 0.08) 45%, transparent 70%)'

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        width: '500px',
        height: '500px',
        background: gradient,
        filter: 'blur(60px)',
        mixBlendMode: theme === 'light' ? 'multiply' : 'screen',
      }}
      className="hidden md:block fixed top-0 left-0 pointer-events-none rounded-full z-0 opacity-100"
    />
  )
}

import Preloader from './components/ui/Preloader'

function App() {
  const theme = useAppStore(state => state.theme)
  const [loading, setLoading] = useState(true)
  
  // Sync dark class on mount and theme change
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  return (
    <Router>
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <AmbientFlashlight />
      <Scene />
      <ContextualGuide />
      <CommandPalette />
      <div className="relative z-30">
        <NavBar />
      </div>
      <div className="relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Radio } from 'lucide-react'

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Missions', href: '#command-center' },
  { label: 'Projects', href: '#projects' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 group">
          <span className="relative w-8 h-8 flex items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-cyan/50 group-hover:animate-spin-slow" />
            <Radio size={16} className="text-cyan" />
          </span>
          <span className="font-display font-bold tracking-[0.15em] text-white text-sm">
            AERONEX
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs tracking-widest text-white/60 hover:text-cyan transition-colors uppercase"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#join" className="hidden md:inline-flex btn-outline text-xs py-2.5 px-5">
          Join Club
        </a>

        <button className="md:hidden text-white" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden glass"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm tracking-widest text-white/70 uppercase"
                >
                  {l.label}
                </a>
              ))}
              <a href="#join" onClick={() => setOpen(false)} className="btn-primary text-center text-xs">
                Join Club
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

import { Instagram, Linkedin, Github, Youtube, Radio } from 'lucide-react'

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Missions', href: '#command-center' },
  { label: 'Projects', href: '#projects' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Join', href: '#join' },
]

const SOCIALS = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Linkedin, label: 'LinkedIn' },
  { icon: Github, label: 'GitHub' },
  { icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer id="footer" className="relative bg-void border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="relative w-8 h-8 flex items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-cyan/50" />
                <Radio size={16} className="text-cyan" />
              </span>
              <span className="font-display font-bold tracking-[0.15em] text-white text-sm">AERONEX</span>
            </div>
            <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">Drone Club</p>
            <p className="mt-3 font-mono text-xs text-gradient tracking-[0.25em]">FLY • COMPUTE • INNOVATE</p>
          </div>

          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} className="font-mono text-xs tracking-widest text-white/50 hover:text-cyan transition-colors uppercase">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href="#"
                aria-label={s.label}
                className="w-9 h-9 rounded-md border border-white/10 flex items-center justify-center text-white/40 hover:text-cyan hover:border-cyan/40 transition-colors"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-3 text-white/25 font-mono text-[10px] tracking-wider">
          <span>© {new Date().getFullYear()} AERONEX DRONE CLUB. ALL SYSTEMS NOMINAL.</span>
          <span>BUILT BY STUDENTS, FOR THE SKY.</span>
        </div>
      </div>
    </footer>
  )
}

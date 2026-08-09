import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lightbulb, PenTool, Hammer, Code2, TestTube2, Plane, LineChart } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const STEPS = [
  { id: 'idea', icon: Lightbulb, label: 'IDEA', desc: 'A member proposes a problem worth solving — a mapping gap, a flight challenge, a new sensor to try.' },
  { id: 'design', icon: PenTool, label: 'DESIGN', desc: 'CAD models, wiring diagrams and a parts list take shape before anything is built.' },
  { id: 'build', icon: Hammer, label: 'BUILD', desc: 'Frame assembly, soldering and hardware integration in the club workshop.' },
  { id: 'program', icon: Code2, label: 'PROGRAM', desc: 'Flight controller firmware, ground-station software and any AI models get written and tuned.' },
  { id: 'test', icon: TestTube2, label: 'TEST', desc: 'Bench tests, tethered flights and safety checks before anything flies free.' },
  { id: 'fly', icon: Plane, label: 'FLY', desc: 'A supervised flight at an approved site, following club safety procedure.' },
  { id: 'analyze', icon: LineChart, label: 'ANALYZE', desc: 'Flight logs and captured data get reviewed to see what worked and what to change next.' },
]

export default function IdeaToFlight() {
  const [active, setActive] = useState(STEPS[0].id)
  const step = STEPS.find((s) => s.id === active)

  return (
    <section className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="How a Build Happens"
          title="From Idea to Flight"
          subtitle="Every project moves through the same engineering cycle — this is the club's actual workflow, not just flying."
        />

        <div className="flex flex-wrap lg:flex-nowrap gap-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon
            const isActive = active === s.id
            return (
              <motion.button
                key={s.id}
                onClick={() => setActive(s.id)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`flex-1 min-w-[110px] flex flex-col items-center gap-2 text-center px-3 py-4 rounded-lg border transition-all duration-300 ${
                  isActive ? 'border-cyan/60 bg-cyan/5 shadow-glow -translate-y-1' : 'border-white/10 hover:border-white/25'
                }`}
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center border ${isActive ? 'border-cyan/50 text-cyan' : 'border-white/15 text-white/40'}`}>
                  <Icon size={16} />
                </div>
                <span className={`font-mono text-[10px] tracking-widest ${isActive ? 'text-cyan-soft' : 'text-white/40'}`}>{s.label}</span>
              </motion.button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="mt-8 glass-panel glow-border rounded-xl p-8 max-w-3xl"
          >
            <div className="eyebrow mb-3">STEP · {step.label}</div>
            <p className="text-white/60 leading-relaxed">{step.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

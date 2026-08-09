import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Plane, Cpu, Cloud, Activity, Signal } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const CARDS = [
  { icon: Plane, label: 'DRONE FLEET', value: '3 ONLINE', color: 'text-cyan' },
  { icon: Cpu, label: 'AI ENGINE', value: 'RUNNING', color: 'text-violet-soft' },
  { icon: Cloud, label: 'CLOUD', value: 'CONNECTED', color: 'text-cyan' },
  { icon: Activity, label: 'TELEMETRY', value: 'LIVE', color: 'text-violet-soft' },
]

export default function CommandCenter() {
  const [pos, setPos] = useState({ x: 42, y: 55 })

  useEffect(() => {
    const id = setInterval(() => {
      setPos((p) => ({
        x: Math.max(10, Math.min(90, p.x + (Math.random() - 0.5) * 8)),
        y: Math.max(10, Math.min(90, p.y + (Math.random() - 0.5) * 8)),
      }))
    }, 1800)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="command-center" className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Live Dashboard"
          title="Mission Control"
          subtitle="A real-time view into fleet status, AI systems and active telemetry — the nerve center of every AERONEX mission."
        />

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel glow-border rounded-lg p-5"
            >
              <c.icon size={20} className={c.color} />
              <div className="mt-4 font-mono text-[10px] tracking-widest text-white/40">{c.label}</div>
              <div className={`font-display font-semibold text-lg mt-1 ${c.color}`}>{c.value}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel glow-border rounded-xl p-6 grid lg:grid-cols-3 gap-8"
        >
          {/* Map */}
          <div className="lg:col-span-2 relative h-72 rounded-lg overflow-hidden border border-cyan/10 bg-navy">
            <div className="absolute inset-0 grid-bg" style={{ maskImage: 'none', WebkitMaskImage: 'none' }} />
            {/* flight path */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <polyline
                points="10,80 30,60 42,55 60,35 80,20"
                fill="none"
                stroke="#a855f7"
                strokeWidth="0.5"
                strokeDasharray="2 2"
                opacity="0.5"
              />
            </svg>
            <motion.div
              className="absolute w-3 h-3"
              animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
              style={{ transform: 'translate(-50%,-50%)' }}
            >
              <span className="absolute inset-0 rounded-full bg-cyan animate-ping opacity-60" />
              <span className="absolute inset-0 rounded-full bg-cyan shadow-glow" />
            </motion.div>
            <div className="absolute top-3 left-3 font-mono text-[10px] text-white/40 tracking-widest">
              LIVE MAP · SECTOR 7G
            </div>
          </div>

          {/* Telemetry readout */}
          <div className="flex flex-col justify-center gap-3">
            <div className="font-mono text-[10px] tracking-widest text-white/40 mb-1">
              MISSION ID: <span className="text-cyan-soft">AX-204</span>
            </div>
            {[
              ['Altitude', '82 m'],
              ['Speed', '24 km/h'],
              ['Battery', '87%'],
              ['GPS', 'Locked'],
              ['Signal', 'Strong'],
            ].map(([label, val]) => (
              <div key={label} className="flex items-center justify-between border-b border-white/5 pb-2">
                <span className="text-white/40 text-sm">{label}</span>
                <span className="font-mono text-sm text-white flex items-center gap-2">
                  {label === 'Signal' && <Signal size={12} className="text-cyan" />}
                  {val}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

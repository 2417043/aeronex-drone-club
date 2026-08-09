import { motion } from 'framer-motion'
import { Plane, Network, Database, BrainCircuit, LayoutDashboard } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import AnimatedCounter from './ui/AnimatedCounter'

const FLOW = [
  { icon: Plane, label: 'Drone' },
  { icon: Network, label: 'API Gateway' },
  { icon: Database, label: 'Cloud Storage' },
  { icon: BrainCircuit, label: 'AI Processing' },
  { icon: LayoutDashboard, label: 'Analytics Dashboard' },
]

const STATS = [
  { value: 2.4, suffix: ' GB', label: 'Data Uploaded', decimals: true },
  { value: 128, suffix: '', label: 'Missions' },
  { value: 1842, suffix: '', label: 'AI Processed' },
  { value: 68, suffix: '%', label: 'Storage' },
]

export default function CloudPlatform() {
  return (
    <section className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Architecture Exploration"
          title="Drone Cloud"
          subtitle="An example architecture the club explores for streaming flight data from drone to dashboard — presented for learning, not a claim of current infrastructure in production."
        />

        <div className="glass-panel glow-border rounded-xl p-8 mb-8 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[600px] gap-2">
            {FLOW.map((f, i) => (
              <div key={f.label} className="flex items-center flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col items-center gap-2 shrink-0"
                >
                  <div className="w-14 h-14 rounded-lg border border-cyan/30 bg-cyan/5 flex items-center justify-center text-cyan">
                    <f.icon size={22} />
                  </div>
                  <span className="font-mono text-[10px] text-white/50 text-center whitespace-nowrap">{f.label}</span>
                </motion.div>
                {i < FLOW.length - 1 && (
                  <div className="flex-1 h-px relative mx-2 bg-white/10 overflow-hidden">
                    <motion.span
                      className="absolute w-2 h-2 -top-[3.5px] rounded-full bg-violet shadow-glow-violet"
                      animate={{ left: ['0%', '100%'] }}
                      transition={{ repeat: Infinity, duration: 1.6, delay: i * 0.2 }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel glow-border rounded-lg p-6 text-center"
            >
              <div className="font-display text-3xl sm:text-4xl font-bold text-gradient">
                {s.decimals ? (
                  <>2.4{s.suffix}</>
                ) : (
                  <AnimatedCounter value={s.value} suffix={s.suffix} />
                )}
              </div>
              <div className="mt-2 font-mono text-[10px] tracking-widest text-white/40 uppercase">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plane, Camera, Radio, Database, BrainCircuit, Sparkles } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const STAGES = [
  { id: 'drone', icon: Plane, label: 'DRONE', desc: 'Autonomous aerial platform equipped with sensors, GPS and a stabilized camera gimbal, executing pre-planned or live flight paths.' },
  { id: 'capture', icon: Camera, label: 'DATA CAPTURE', desc: 'High-resolution imagery, video and multispectral data are captured mid-flight along with positional metadata.' },
  { id: 'iot', icon: Radio, label: 'IoT / TELEMETRY', desc: 'Onboard sensors stream live telemetry — altitude, speed, battery, orientation — over a low-latency radio link.' },
  { id: 'cloud', icon: Database, label: 'CLOUD STORAGE', desc: 'Captured data and telemetry logs are synced to cloud storage for durable, versioned access by the processing pipeline.' },
  { id: 'ai', icon: BrainCircuit, label: 'AI PROCESSING', desc: 'Computer vision models analyze imagery for object detection, classification and anomaly detection at scale.' },
  { id: 'insight', icon: Sparkles, label: 'INTELLIGENT INSIGHTS', desc: 'Processed results are turned into maps, reports and dashboards — decision-ready intelligence from raw flight data.' },
]

export default function Pipeline() {
  const [active, setActive] = useState(STAGES[0].id)
  const activeStage = STAGES.find((s) => s.id === active)

  return (
    <section id="pipeline" className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="System Architecture"
          title="Drone → Cloud → AI"
          subtitle="Every mission follows the same intelligence pipeline — from raw flight data to actionable insight. Select a stage to learn more."
        />

        <div className="relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-cyan/0 via-cyan/40 to-violet/0" />

          <div className="grid lg:grid-cols-6 gap-4">
            {STAGES.map((s, i) => {
              const Icon = s.icon
              const isActive = active === s.id
              return (
                <motion.button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={`relative text-left glass-panel rounded-lg p-5 transition-all duration-300 ${
                    isActive ? 'border-cyan/60 shadow-glow -translate-y-1' : 'border-white/10 hover:border-cyan/30'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-md flex items-center justify-center mb-4 border ${
                      isActive ? 'bg-cyan/10 border-cyan/40 text-cyan' : 'border-white/10 text-white/40'
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="font-mono text-[10px] text-white/30 mb-1">0{i + 1}</div>
                  <div className="font-display text-sm font-semibold text-white tracking-wide">{s.label}</div>

                  {/* particle stream to next node */}
                  {i < STAGES.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-4 h-px overflow-hidden">
                      <motion.span
                        className="absolute w-1.5 h-1.5 rounded-full bg-cyan shadow-glow"
                        animate={{ x: [0, 16] }}
                        transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.15 }}
                      />
                    </div>
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mt-8 glass-panel glow-border rounded-xl p-8 max-w-3xl"
          >
            <div className="eyebrow mb-3">{activeStage.label}</div>
            <p className="text-white/60 leading-relaxed">{activeStage.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

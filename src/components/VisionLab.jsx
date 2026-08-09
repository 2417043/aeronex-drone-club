import { useState } from 'react'
import { motion } from 'framer-motion'
import { ScanLine, Sprout, Flame, Car, Map, Building2 } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const DETECTIONS = [
  { label: 'Vehicle', conf: 96, top: '58%', left: '18%', w: '14%', h: '10%' },
  { label: 'Person', conf: 91, top: '70%', left: '42%', w: '6%', h: '12%' },
  { label: 'Building', conf: 98, top: '20%', left: '55%', w: '30%', h: '28%' },
  { label: 'Tree', conf: 94, top: '35%', left: '8%', w: '12%', h: '16%' },
]

const APPS = [
  { icon: Car, label: 'Object Detection' },
  { icon: Sprout, label: 'Crop Monitoring' },
  { icon: Flame, label: 'Disaster Detection' },
  { icon: Map, label: 'Traffic Analysis' },
  { icon: Building2, label: 'Land Mapping' },
  { icon: ScanLine, label: 'Infrastructure Inspection' },
]

export default function VisionLab() {
  const [slider, setSlider] = useState(50)

  return (
    <section id="vision-lab" className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Computer Vision"
          title="AI Vision Lab"
          subtitle="Simulated demonstration of computer vision applied to aerial imagery. Connect a real inference backend to activate live analysis."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Detection demo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel glow-border rounded-xl p-4"
          >
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-gradient-to-br from-navy via-panel to-navy border border-cyan/10">
              {/* faux aerial texture */}
              <div className="absolute inset-0 opacity-40" style={{
                backgroundImage: 'linear-gradient(135deg, rgba(0,229,255,0.08) 0%, transparent 40%), linear-gradient(315deg, rgba(168,85,247,0.1) 0%, transparent 45%)'
              }} />
              <div className="absolute inset-0 grid-bg opacity-30" style={{ maskImage: 'none', WebkitMaskImage: 'none' }} />

              <motion.div
                className="absolute left-0 right-0 h-8 bg-gradient-to-b from-cyan/0 via-cyan/20 to-cyan/0"
                animate={{ top: ['0%', '100%'] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
              />

              {DETECTIONS.map((d, i) => (
                <motion.div
                  key={d.label}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                  className="absolute border border-cyan shadow-glow rounded-sm"
                  style={{ top: d.top, left: d.left, width: d.w, height: d.h }}
                >
                  <span className="absolute -top-5 left-0 font-mono text-[9px] bg-cyan text-void px-1.5 py-0.5 whitespace-nowrap">
                    {d.label} {d.conf}%
                  </span>
                </motion.div>
              ))}

              <div className="absolute bottom-3 left-3 font-mono text-[9px] text-cyan/70 tracking-widest">
                AX-CAM-01 · LIVE INFERENCE (DEMO)
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ['Objects Detected', '18'],
                ['Confidence', '94.7%'],
                ['Processing', 'COMPLETE'],
              ].map(([l, v]) => (
                <div key={l} className="bg-white/[0.03] border border-white/10 rounded-md p-3">
                  <div className="font-mono text-[9px] text-white/40 tracking-wider">{l}</div>
                  <div className="font-display text-sm text-cyan-soft mt-1">{v}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Before/after + applications */}
          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel glow-border rounded-xl p-5"
            >
              <div className="eyebrow mb-3">Before / After · AI Enhancement</div>
              <div className="relative aspect-video rounded-lg overflow-hidden select-none">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-900" />
                <div
                  className="absolute inset-0 bg-gradient-to-br from-cyan/30 via-violet/20 to-transparent"
                  style={{ clipPath: `inset(0 ${100 - slider}% 0 0)` }}
                />
                <div className="absolute inset-0 grid-bg opacity-30" style={{ maskImage: 'none', WebkitMaskImage: 'none' }} />
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-cyan shadow-glow"
                  style={{ left: `${slider}%` }}
                />
                <span className="absolute top-2 left-2 font-mono text-[9px] text-white/50">RAW</span>
                <span className="absolute top-2 right-2 font-mono text-[9px] text-cyan-soft">AI ENHANCED</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={slider}
                onChange={(e) => setSlider(Number(e.target.value))}
                className="w-full mt-4 accent-cyan"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-panel glow-border rounded-xl p-5 flex-1"
            >
              <div className="eyebrow mb-4">Potential Applications</div>
              <div className="grid grid-cols-2 gap-3">
                {APPS.map((a) => (
                  <div
                    key={a.label}
                    className="flex items-center gap-2 bg-white/[0.03] hover:bg-cyan/5 border border-white/10 hover:border-cyan/30 rounded-md px-3 py-2.5 transition-colors"
                  >
                    <a.icon size={15} className="text-cyan shrink-0" />
                    <span className="text-xs text-white/70">{a.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <p className="mt-6 text-center text-white/30 text-xs font-mono">
          * All detections, imagery and metrics on this page are simulated for demonstration purposes.
        </p>
      </div>
    </section>
  )
}

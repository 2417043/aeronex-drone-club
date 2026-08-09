import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, CheckCircle2, Loader2 } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const STEPS = [
  'MISSION INITIALIZING',
  'DRONE TAKEOFF',
  'FLIGHT PATH CREATED',
  'DATA CAPTURE',
  'CLOUD UPLOAD',
  'AI ANALYSIS',
  'MISSION COMPLETE',
]

const PATH_POINTS = '5,85 20,60 35,68 50,35 65,45 82,15'

export default function MissionSimulator() {
  const [stepIdx, setStepIdx] = useState(-1)
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!running) return
    if (stepIdx >= STEPS.length - 1) {
      setDone(true)
      setRunning(false)
      return
    }
    const id = setTimeout(() => setStepIdx((s) => s + 1), 900)
    return () => clearTimeout(id)
  }, [running, stepIdx])

  const start = () => {
    setDone(false)
    setStepIdx(0)
    setRunning(true)
  }

  return (
    <section className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Live Simulation"
          title="Mission Simulator"
          subtitle="Run a simulated agricultural survey and watch the mission unfold from takeoff to AI analysis. All results shown are demo data."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Params + control */}
          <div className="lg:col-span-2 glass-panel glow-border rounded-xl p-6 flex flex-col">
            <div className="eyebrow mb-1">Mission Brief</div>
            <div className="font-display text-xl text-white font-semibold mb-5">Agricultural Survey</div>

            <div className="space-y-3 mb-6">
              {[
                ['Location', 'North Field, Sector 4'],
                ['Altitude', '80 m'],
                ['Distance', '3.2 km'],
                ['Battery', '92%'],
                ['Flight Time', '~11 min'],
              ].map(([l, v]) => (
                <div key={l} className="flex justify-between text-sm border-b border-white/5 pb-2">
                  <span className="text-white/40">{l}</span>
                  <span className="font-mono text-white/80">{v}</span>
                </div>
              ))}
            </div>

            <button
              onClick={start}
              disabled={running}
              className="btn-primary text-sm mt-auto flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {running ? <Loader2 size={16} className="animate-spin" /> : <Play size={16} />}
              {running ? 'Mission Running…' : 'Start Mission'}
            </button>
          </div>

          {/* Map + sequence */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="relative aspect-[16/9] glass-panel glow-border rounded-xl overflow-hidden">
              <div className="absolute inset-0 grid-bg opacity-30" style={{ maskImage: 'none', WebkitMaskImage: 'none' }} />
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.polyline
                  points={PATH_POINTS}
                  fill="none"
                  stroke="#00e5ff"
                  strokeWidth="0.6"
                  strokeLinecap="round"
                  strokeDasharray="200"
                  initial={{ strokeDashoffset: 200 }}
                  animate={{ strokeDashoffset: stepIdx >= 1 ? 0 : 200 }}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                />
              </svg>
              {stepIdx >= 1 && (
                <motion.div
                  className="absolute w-3 h-3 rounded-full bg-violet shadow-glow-violet"
                  style={{ offsetPath: `path("M ${PATH_POINTS.split(' ').map((p) => p.replace(',', ' ')).join(' L ')}")` }}
                  initial={{ offsetDistance: '0%' }}
                  animate={{ offsetDistance: done ? '100%' : stepIdx >= 5 ? '100%' : '80%' }}
                  transition={{ duration: 3, ease: 'easeInOut' }}
                />
              )}
              <div className="absolute top-3 left-3 font-mono text-[10px] text-white/40 tracking-widest">
                FLIGHT PATH · LIVE SIM
              </div>
            </div>

            <div className="glass-panel glow-border rounded-xl p-5">
              <div className="flex flex-col gap-2">
                {STEPS.map((s, i) => {
                  const state = i < stepIdx ? 'done' : i === stepIdx ? 'active' : 'pending'
                  return (
                    <div key={s} className="flex items-center gap-3">
                      {state === 'done' && <CheckCircle2 size={14} className="text-cyan shrink-0" />}
                      {state === 'active' && <Loader2 size={14} className="text-violet-soft animate-spin shrink-0" />}
                      {state === 'pending' && <span className="w-3.5 h-3.5 rounded-full border border-white/15 shrink-0" />}
                      <span
                        className={`font-mono text-xs tracking-wider ${
                          state === 'pending' ? 'text-white/25' : state === 'active' ? 'text-violet-soft' : 'text-white/70'
                        }`}
                      >
                        {s}
                      </span>
                    </div>
                  )
                })}
              </div>

              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-5 pt-5 border-t border-cyan/20"
                  >
                    <div className="font-display text-cyan font-semibold mb-3 tracking-wide">MISSION SUCCESS</div>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        ['Area Surveyed', '14.2 ha'],
                        ['Images Captured', '248'],
                        ['AI Detections', '73'],
                      ].map(([l, v]) => (
                        <div key={l} className="bg-white/[0.03] border border-white/10 rounded-md p-3">
                          <div className="font-mono text-[9px] text-white/40">{l}</div>
                          <div className="font-display text-sm text-cyan-soft mt-1">{v}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

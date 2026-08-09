import { Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Float, PerspectiveCamera } from '@react-three/drei'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import DroneModel from './three/DroneModel'
import ParticleField from './ui/ParticleField'

function useTelemetry() {
  const [t, setT] = useState({ alt: 82, spd: 24, bat: 87 })
  useEffect(() => {
    const id = setInterval(() => {
      setT((prev) => ({
        alt: Math.max(60, Math.min(120, prev.alt + (Math.random() - 0.5) * 4)),
        spd: Math.max(10, Math.min(40, prev.spd + (Math.random() - 0.5) * 3)),
        bat: Math.max(60, prev.bat - Math.random() * 0.05),
      }))
    }, 1400)
    return () => clearInterval(id)
  }, [])
  return t
}

function TelemetryChip({ label, value, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.6 }}
      className="glass rounded-md px-3 py-2 font-mono text-[11px] tracking-wider flex items-center justify-between gap-4 min-w-[140px]"
    >
      <span className="text-white/40">{label}</span>
      <span className="text-cyan-soft">{value}</span>
    </motion.div>
  )
}

export default function Hero() {
  const t = useTelemetry()

  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden bg-void flex items-center">
      {/* Backgrounds */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0 noise" />
      <ParticleField count={44} />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-cyan/10 blur-[160px]" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-violet/10 blur-[140px]" />

      {/* Radar */}
      <div className="hidden lg:block absolute top-32 right-16 w-40 h-40 rounded-full border border-cyan/20">
        <div className="absolute inset-0 rounded-full radar-sweep animate-[spin_4s_linear_infinite]" />
        <div className="absolute inset-4 rounded-full border border-cyan/10" />
        <div className="absolute inset-8 rounded-full border border-cyan/10" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16 w-full grid lg:grid-cols-2 gap-10 items-center">
        {/* Left: copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow flex items-center gap-3 mb-6"
          >
            <span className="status-dot bg-cyan animate-pulse" />
            [YOUR COLLEGE] • DRONE TECHNOLOGY & AI
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-white leading-[0.95] text-6xl sm:text-7xl xl:text-8xl tracking-tight"
          >
            AERONEX
            <span className="block text-2xl sm:text-3xl mt-2 text-white/40 tracking-[0.3em] font-medium">
              DRONE CLUB
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 font-mono text-sm sm:text-base tracking-[0.25em] text-gradient font-semibold"
          >
            FLY • COMPUTE • INNOVATE
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 text-white/55 max-w-md leading-relaxed"
          >
            Where students build intelligent aerial systems — designing,
            programming and flying drones, and applying AI and cloud tools to
            what they capture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary text-sm">
              Explore Our Work
            </a>
            <a href="#join" className="btn-outline text-sm">
              Join the Club
            </a>
          </motion.div>
        </div>

        {/* Right: 3D drone + telemetry */}
        <div className="relative h-[420px] sm:h-[520px]">
          <Canvas dpr={[1, 1.5]} className="!absolute inset-0">
            <PerspectiveCamera makeDefault position={[2.4, 1.4, 2.4]} fov={40} />
            <ambientLight intensity={0.5} />
            <pointLight position={[3, 3, 3]} intensity={1.4} color="#00e5ff" />
            <pointLight position={[-3, -2, -3]} intensity={1} color="#a855f7" />
            <Suspense fallback={null}>
              <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
                <DroneModel scale={1.6} />
              </Float>
            </Suspense>
          </Canvas>

          <div className="absolute top-2 left-0 flex flex-col gap-2">
            <TelemetryChip label="ALT" value={`${t.alt.toFixed(0)} m`} delay={0.5} />
            <TelemetryChip label="SPD" value={`${t.spd.toFixed(0)} km/h`} delay={0.6} />
            <TelemetryChip label="BAT" value={`${t.bat.toFixed(0)}%`} delay={0.7} />
          </div>
          <div className="absolute bottom-4 right-0 flex flex-col gap-2 items-end">
            <TelemetryChip label="GPS" value="LOCKED" delay={0.8} />
            <TelemetryChip label="AI" value="ONLINE" delay={0.9} />
          </div>
        </div>
      </div>

      <motion.a
        href="#command-center"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 hover:text-cyan transition-colors"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ChevronDown size={22} />
      </motion.a>
    </section>
  )
}

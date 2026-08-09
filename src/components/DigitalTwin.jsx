import { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera, Float } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import DroneModel from './three/DroneModel'

const COMPONENTS = [
  { id: 'fc', label: 'Flight Controller', desc: 'Acts as the brain of the drone and processes sensor data to maintain stable flight.' },
  { id: 'gps', label: 'GPS', desc: 'Provides global positioning for autonomous navigation, waypoint missions and return-to-home.' },
  { id: 'camera', label: 'Camera', desc: 'Captures stabilized aerial imagery and video for mapping, inspection and AI analysis.' },
  { id: 'battery', label: 'Battery', desc: 'Supplies power to all systems — capacity and voltage directly determine flight time.' },
  { id: 'props', label: 'Propellers', desc: 'Convert motor torque into thrust and lift, tuned for efficiency and stability.' },
  { id: 'motors', label: 'Motors', desc: 'Brushless motors deliver precise, responsive thrust for agile flight control.' },
  { id: 'sensors', label: 'Sensors', desc: 'IMU, barometer and obstacle sensors feed real-time data to the flight controller.' },
]

export default function DigitalTwin() {
  const [active, setActive] = useState(COMPONENTS[0].id)
  const activeComp = COMPONENTS.find((c) => c.id === active)

  return (
    <section className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Interactive Model"
          title="Drone Digital Twin"
          subtitle="Rotate the model and select a component to learn how it contributes to flight."
        />

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 relative h-[420px] glass-panel glow-border rounded-xl overflow-hidden">
            <Canvas dpr={[1, 1.5]}>
              <PerspectiveCamera makeDefault position={[2.6, 1.6, 2.6]} fov={42} />
              <ambientLight intensity={0.6} />
              <pointLight position={[3, 3, 3]} intensity={1.4} color="#00e5ff" />
              <pointLight position={[-3, -2, -3]} intensity={1} color="#a855f7" />
              <Suspense fallback={null}>
                <Float speed={1.1} rotationIntensity={0.15} floatIntensity={0.4}>
                  <DroneModel scale={2.1} />
                </Float>
              </Suspense>
              <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.2} />
            </Canvas>
            <div className="absolute bottom-3 left-3 flex items-center gap-2 font-mono text-[10px] text-white/40">
              <RotateCw size={12} /> DRAG TO ROTATE
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-2">
              {COMPONENTS.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActive(c.id)}
                  className={`text-left px-3 py-2.5 rounded-md border text-xs font-medium transition-all ${
                    active === c.id
                      ? 'border-cyan/60 bg-cyan/10 text-cyan-soft shadow-glow'
                      : 'border-white/10 text-white/50 hover:border-white/25'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="glass-panel glow-border rounded-xl p-6 flex-1"
              >
                <div className="eyebrow mb-3">{activeComp.label.toUpperCase()}</div>
                <p className="text-white/60 leading-relaxed text-sm">{activeComp.desc}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

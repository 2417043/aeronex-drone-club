import { motion } from 'framer-motion'
import { Navigation2, BrainCircuit, Mountain, Wrench } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const AREAS = [
  {
    icon: Navigation2,
    title: 'Autonomous Flight',
    desc: 'Flight planning and control logic that lets a drone follow a route, hold position and react to its surroundings on its own.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Computer Vision',
    desc: 'Models that turn aerial footage into detections and insight — objects, terrain features, changes over time.',
  },
  {
    icon: Mountain,
    title: 'Aerial Mapping',
    desc: 'Turning overlapping drone imagery into maps, 3D terrain models and survey data using photogrammetry.',
  },
  {
    icon: Wrench,
    title: 'Drone Systems',
    desc: 'The hardware side — frames, flight controllers, sensors and power systems that members assemble and tune by hand.',
  },
]

export default function WhatWeBuild() {
  return (
    <section id="about" className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="About the Club"
          title="What We Build"
          subtitle="AERONEX is a student club, not a company — everything here is built, tested and flown by members."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AREAS.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-panel glow-border rounded-xl p-6"
            >
              <div className="w-11 h-11 rounded-md border border-cyan/25 bg-cyan/5 flex items-center justify-center text-cyan mb-5">
                <a.icon size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-2">{a.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

// Reusable event data shape — add/edit entries here to update the timeline.
// status: 'OPEN' | 'COMING SOON' | 'CLOSED'
const EVENTS = [
  { title: 'Drone Workshop', date: 'TBD', loc: 'Robotics Lab', desc: 'Hands-on build session covering frame assembly, ESCs and flight controller setup.', status: 'COMING SOON' },
  { title: 'AI Bootcamp', date: 'TBD', loc: 'Innovation Center', desc: 'A weekend intensive on computer vision fundamentals applied to aerial imagery.', status: 'COMING SOON' },
  { title: 'Drone Racing', date: 'TBD', loc: 'Open Grounds', desc: 'FPV racing meet for club members — bring your own build or fly a club rig.', status: 'COMING SOON' },
  { title: 'Hackathon', date: 'TBD', loc: 'Main Auditorium', desc: 'Build sprint combining drones, AI and cloud tools, open to all departments.', status: 'COMING SOON' },
  { title: 'Industry Talk', date: 'TBD', loc: 'Seminar Hall', desc: 'Guest session on autonomous systems, subject to speaker confirmation.', status: 'COMING SOON' },
  { title: 'Aerial Mapping Workshop', date: 'TBD', loc: 'Robotics Lab', desc: 'Learn photogrammetry workflows to turn drone imagery into 3D terrain models.', status: 'COMING SOON' },
]

const STATUS_STYLES = {
  OPEN: 'text-cyan-soft border-cyan/30 bg-cyan/10',
  'COMING SOON': 'text-white/50 border-white/20 bg-white/5',
  CLOSED: 'text-white/30 border-white/10 bg-white/[0.02]',
}

function EventCard({ title, date, loc, desc, status, i }) {
  const registerDisabled = status !== 'OPEN'
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: i * 0.05, duration: 0.5 }}
      className="relative"
    >
      <div className="absolute -left-8 sm:-left-12 top-1.5 w-3.5 h-3.5 rounded-full bg-void border-2 border-cyan shadow-glow" />
      <div className="glass-panel glow-border rounded-xl p-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
          <span className={`font-mono text-[9px] tracking-wider border rounded-full px-2 py-0.5 ${STATUS_STYLES[status]}`}>
            {status}
          </span>
        </div>
        <div className="flex flex-wrap gap-4 mb-3">
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-cyan-soft">
            <Calendar size={12} /> {date}
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-white/40">
            <MapPin size={12} /> {loc}
          </span>
        </div>
        <p className="text-white/50 text-sm leading-relaxed mb-4">{desc}</p>
        <button
          disabled={registerDisabled}
          className={registerDisabled ? 'font-mono text-xs tracking-wide text-white/30 border border-white/10 rounded-md px-4 py-2 cursor-not-allowed' : 'btn-outline text-xs py-2 px-4'}
        >
          {registerDisabled ? 'Registration Opens Soon' : 'Register'}
        </button>
      </div>
    </motion.div>
  )
}

export default function Events() {
  return (
    <section id="events" className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeading
          eyebrow="Mission Timeline"
          title="Upcoming Events"
          subtitle="Placeholder schedule — dates, locations and registration links will be added as events are confirmed."
        />

        <div className="relative pl-8 sm:pl-12">
          <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-cyan/60 via-violet/40 to-transparent" />
          <div className="flex flex-col gap-10">
            {EVENTS.map((e, i) => (
              <EventCard key={e.title} {...e} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

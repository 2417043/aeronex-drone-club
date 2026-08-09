import { motion } from 'framer-motion'
import { Trophy, Award, GraduationCap, BadgeCheck, FlaskConical } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import AnimatedCounter from './ui/AnimatedCounter'

const STATS = [
  { value: 15, suffix: '+', label: 'Projects' },
  { value: 10, suffix: '+', label: 'Events' },
  { value: 50, suffix: '+', label: 'Members' },
  { value: 8, suffix: '+', label: 'Competitions' },
]

const CARDS = [
  { icon: Trophy, title: 'Hackathons', desc: 'Placeholder — regional and national hackathon appearances by club teams.' },
  { icon: Award, title: 'Competitions', desc: 'Placeholder — drone racing and robotics competition entries.' },
  { icon: GraduationCap, title: 'Workshops', desc: 'Placeholder — hands-on sessions run for members and campus community.' },
  { icon: BadgeCheck, title: 'Certifications', desc: 'Placeholder — member certifications in drone piloting and AI fundamentals.' },
  { icon: FlaskConical, title: 'Research Projects', desc: 'Placeholder — ongoing and completed member-led research initiatives.' },
]

export default function Achievements() {
  return (
    <section className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading eyebrow="Track Record" title="Achievements" subtitle="Placeholder figures — update once real club data is available." />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-display text-5xl sm:text-6xl font-bold text-gradient">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-mono text-xs tracking-widest text-white/40 uppercase">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CARDS.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel glow-border rounded-lg p-5"
            >
              <c.icon size={20} className="text-violet-soft mb-4" />
              <h3 className="font-display font-semibold text-white mb-2">{c.title}</h3>
              <p className="text-white/45 text-xs leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

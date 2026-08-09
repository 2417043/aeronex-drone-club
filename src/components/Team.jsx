import { motion } from 'framer-motion'
import { ImagePlus } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const CATEGORIES = [
  { name: 'Club Leadership', roles: ['President', 'Vice President'] },
  { name: 'AI & Computer Vision', roles: ['AI Lead', 'ML Engineer'] },
  { name: 'Drone Operations', roles: ['Flight Operations Lead', 'Flight Technician'] },
  { name: 'Hardware & Electronics', roles: ['Hardware Lead', 'Electronics Engineer'] },
  { name: 'Cloud & Software', roles: ['Cloud Lead', 'Software Engineer'] },
  { name: 'Design & Media', roles: ['Design Lead', 'Media Coordinator'] },
]

function MemberSlot({ role, area, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06 }}
      className="rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-5"
    >
      <div className="w-14 h-14 rounded-full border border-dashed border-white/20 flex flex-col items-center justify-center mb-4 text-white/25 gap-0.5">
        <ImagePlus size={16} />
      </div>
      <div className="font-mono text-[9px] tracking-widest text-white/25 uppercase mb-1">[Add Photo]</div>
      <div className="font-display font-semibold text-white/40 text-sm italic">Member Name</div>
      <div className="font-mono text-[10px] text-cyan-soft/70 tracking-wide mt-0.5">{role}</div>
      <div className="text-white/30 text-xs mt-2 leading-relaxed">{area}</div>
    </motion.div>
  )
}

export default function Team() {
  return (
    <section id="team" className="relative py-28 bg-void overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="The Crew"
          title="Mission Crew"
          subtitle="Roster to be filled in by the club — every card below is an open slot, not a real member."
        />

        <div className="flex flex-col gap-14">
          {CATEGORIES.map((cat) => (
            <div key={cat.name}>
              <div className="flex items-center gap-3 mb-5">
                <span className="w-6 h-px bg-violet" />
                <h3 className="font-mono text-xs tracking-[0.25em] text-white/50 uppercase">{cat.name}</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {cat.roles.map((role, i) => (
                  <MemberSlot key={role} role={role} area="Technical area to be added" i={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

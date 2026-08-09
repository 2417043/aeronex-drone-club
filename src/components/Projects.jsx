import { motion } from 'framer-motion'
import { ArrowUpRight, Sprout, AlertTriangle, Navigation2, CloudFog, Mountain } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const STATUS_STYLES = {
  CONCEPT: 'text-white/50 border-white/20 bg-white/5',
  'IN DEVELOPMENT': 'text-amber border-amber/30 bg-amber/10',
  PROTOTYPE: 'text-violet-soft border-violet/30 bg-violet/10',
  COMPLETED: 'text-cyan-soft border-cyan/30 bg-cyan/10',
}

const PROJECTS = [
  {
    num: '01',
    icon: Sprout,
    title: 'Smart Agriculture',
    problem: 'Manually walking large fields to spot crop stress is slow and inconsistent.',
    solution: 'A drone flies a fixed grid over the field and flags stressed zones for closer inspection.',
    tech: ['Multispectral Imaging', 'NDVI', 'CV'],
    status: 'IN DEVELOPMENT',
  },
  {
    num: '02',
    icon: AlertTriangle,
    title: 'AI Disaster Mapping',
    problem: 'After a flood or storm, ground teams need to know which areas are hit hardest — fast.',
    solution: 'Aerial imagery is compared before/after and run through a segmentation model to flag damage.',
    tech: ['Segmentation', 'Change Detection'],
    status: 'CONCEPT',
  },
  {
    num: '03',
    icon: Navigation2,
    title: 'Autonomous Navigation',
    problem: "Manual piloting doesn't scale for repeatable survey routes.",
    solution: 'Waypoint-based flight planning with basic obstacle awareness for repeatable missions.',
    tech: ['Path Planning', 'Flight Controller Firmware'],
    status: 'PROTOTYPE',
  },
  {
    num: '04',
    icon: CloudFog,
    title: 'AI Cloud Removal',
    problem: 'Cloud cover regularly ruins otherwise-useful aerial captures.',
    solution: 'A restoration model reconstructs obscured regions from surrounding context.',
    tech: ['GANs', 'Image Restoration'],
    status: 'CONCEPT',
  },
  {
    num: '05',
    icon: Mountain,
    title: '3D Aerial Mapping',
    problem: 'Ground surveying campus terrain by hand takes days.',
    solution: 'Overlapping drone captures are stitched into an orthomosaic and 3D terrain model.',
    tech: ['Photogrammetry', 'Point Cloud'],
    status: 'COMPLETED',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-6">
        <SectionHeading
          eyebrow="Research & Builds"
          title="Projects"
          subtitle="Explorations by AERONEX members across autonomy, computer vision and geospatial intelligence. Status reflects current progress, not a finished product."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              className="group glass-panel glow-border rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-white/30">{p.num}</span>
                  <div className="w-10 h-10 rounded-md border border-cyan/20 bg-cyan/5 flex items-center justify-center text-cyan group-hover:shadow-glow transition-shadow">
                    <p.icon size={18} />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="font-display text-xl font-semibold text-white">{p.title}</h3>
                  <span className={`font-mono text-[9px] tracking-wider border rounded-full px-2 py-0.5 ${STATUS_STYLES[p.status]}`}>
                    {p.status}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div>
                    <div className="font-mono text-[9px] tracking-widest text-white/30 mb-1">PROBLEM</div>
                    <p className="text-white/55 text-sm leading-relaxed">{p.problem}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[9px] tracking-widest text-white/30 mb-1">SOLUTION</div>
                    <p className="text-white/55 text-sm leading-relaxed">{p.solution}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="font-mono text-[9px] tracking-widest text-white/30 mt-5 mb-2">TECHNOLOGY</div>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] tracking-wide text-cyan-soft border border-cyan/20 bg-cyan/5 rounded-full px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button className="inline-flex items-center gap-1.5 text-sm text-white/60 group-hover:text-cyan transition-colors">
                  View Project <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

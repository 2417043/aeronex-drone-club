import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle2, Mail, Wrench, Radio, Cpu, ScanEye, BrainCircuit, Cloud, PenTool } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'

const SKILLS = [
  { icon: Wrench, label: 'Drone Assembly' },
  { icon: Radio, label: 'Flight Operations' },
  { icon: Cpu, label: 'Embedded Systems' },
  { icon: ScanEye, label: 'Computer Vision' },
  { icon: BrainCircuit, label: 'AI' },
  { icon: Cloud, label: 'Cloud' },
  { icon: PenTool, label: 'CAD & Design' },
]

export default function JoinCTA() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="join" className="relative py-28 bg-abyss overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-cyan/5 blur-[160px]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <div className="eyebrow justify-center flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-cyan" /> Recruitment Open
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white tracking-tight">
            READY TO TAKE <span className="text-gradient">FLIGHT?</span>
          </h2>
          <p className="mt-5 text-white/50 max-w-lg mx-auto">
            Join a community exploring drones, AI, cloud technology and autonomous systems.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#join-form" className="btn-primary text-sm">Apply to Join</a>
            <a href="#footer" className="btn-outline text-sm flex items-center gap-2">
              <Mail size={15} /> Contact Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel glow-border rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto mb-8"
        >
          <div className="eyebrow mb-4">What You Can Learn</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SKILLS.map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-2 bg-white/[0.03] border border-white/10 rounded-md px-3 py-2.5"
              >
                <s.icon size={15} className="text-cyan shrink-0" />
                <span className="text-xs text-white/70">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          id="join-form"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel glow-border rounded-2xl p-6 sm:p-10 max-w-2xl mx-auto"
        >
          {submitted ? (
            <div className="text-center py-10">
              <CheckCircle2 size={40} className="text-cyan mx-auto mb-4" />
              <h3 className="font-display text-xl text-white font-semibold">Transmission Received</h3>
              <p className="text-white/50 text-sm mt-2">Thanks for applying — the crew will reach out soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
              <Field label="Year" name="year" />
              <Field label="Department" name="department" />
              <Field label="Technical Interests" name="interests" full />
              <TextArea label="Why do you want to join?" name="why" full />

              <button type="submit" className="btn-primary sm:col-span-2 text-sm flex items-center justify-center gap-2 mt-2">
                <Send size={15} /> Submit Application
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', required, full }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        className="mt-2 w-full bg-white/[0.03] border border-white/10 focus:border-cyan/50 rounded-md px-4 py-2.5 text-sm text-white outline-none transition-colors placeholder:text-white/20"
        placeholder={label}
      />
    </label>
  )
}

function TextArea({ label, name, full }) {
  return (
    <label className={`block ${full ? 'sm:col-span-2' : ''}`}>
      <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase">{label}</span>
      <textarea
        name={name}
        rows={4}
        className="mt-2 w-full bg-white/[0.03] border border-white/10 focus:border-cyan/50 rounded-md px-4 py-2.5 text-sm text-white outline-none transition-colors resize-none placeholder:text-white/20"
        placeholder="Tell us a bit about yourself…"
      />
    </label>
  )
}

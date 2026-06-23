import { motion } from 'framer-motion'
import { experienceTimeline } from '../../utils/data'

export default function Timeline() {
  return (
    <section id="experience" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        Experience <span className="gradient-text">Timeline</span>
      </h2>

      <div className="relative border-l-2 border-white/10 ml-3">
        {experienceTimeline.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="mb-8 ml-6 relative"
          >
            <span className="absolute -left-[34px] top-1 w-4 h-4 rounded-full bg-brand-gradient ring-4 ring-slate-950" />
            <span className="inline-block text-xs font-bold px-2 py-1 rounded-md bg-brand-gradient mb-1">
              {item.year}
            </span>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-sm text-slate-400">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

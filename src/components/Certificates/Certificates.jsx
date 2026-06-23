import { motion } from 'framer-motion'
import { FiAward } from 'react-icons/fi'
import { certificates } from '../../utils/data'

export default function Certificates() {
  return (
    <section id="certificates" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        <span className="gradient-text">Certificates</span>
      </h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certificates.map((cert) => (
          <motion.div
            key={cert.id}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl overflow-hidden"
          >
            <img src={cert.image} alt={cert.title} className="w-full h-32 object-cover" />
            <div className="p-4">
              <div className="flex items-center gap-2 mb-1">
                <FiAward className="text-amber-400" />
                <h3 className="font-semibold">{cert.title}</h3>
              </div>
              <p className="text-xs text-slate-400 mb-3">{cert.category}</p>
              <a href={cert.link} className="text-sm text-blue-400 hover:underline">
                View Certificate →
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

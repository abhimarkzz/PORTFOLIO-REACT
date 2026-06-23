import { motion } from 'framer-motion'

/**
 * TechCard - small presentational card with a hover-lift animation.
 */
export default function TechCard({ name }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -6 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="glass rounded-xl px-5 py-4 text-center font-medium cursor-default"
    >
      {name}
    </motion.div>
  )
}

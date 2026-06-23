import { motion } from 'framer-motion'
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiDownload,
  FiSend,
  FiCode,
  FiStar,
  FiFolder,
} from 'react-icons/fi'
import { useAppContext } from '../../context/AppContext'
import AnimatedCounter from './AnimatedCounter'

const socialIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  instagram: FiInstagram,
  facebook: FiFacebook,
  twitter: FiTwitter,
}

export default function Hero() {
  const { profile } = useAppContext()

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 grid md:grid-cols-2 gap-10 items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="justify-self-center"
      >
        <div className="w-64 h-64 rounded-full bg-brand-gradient p-1.5 shadow-2xl">
          <img
            src="https://picsum.photos/seed/profile/400/400"
            alt={profile.name}
            className="w-full h-full rounded-full object-cover border-4 border-slate-950"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <p className="text-slate-400 mb-1">Hello, I&apos;m</p>
        <h1 className="text-4xl sm:text-5xl font-extrabold gradient-text mb-2">{profile.name}</h1>
        <p className="text-lg font-semibold mb-2">{profile.role} 🚀</p>
        <p className="text-slate-400 mb-6 max-w-md">{profile.tagline}</p>

        {/* Stats cards */}
        <div className="grid grid-cols-3 gap-3 mb-6 max-w-md">
          <div className="glass rounded-xl p-3 flex flex-col items-center">
            <FiCode className="text-blue-400 mb-1" />
            <AnimatedCounter value={profile.stats.repositories} />
            <span className="text-xs text-slate-400">Repositories</span>
          </div>
          <div className="glass rounded-xl p-3 flex flex-col items-center">
            <FiStar className="text-amber-400 mb-1" />
            <AnimatedCounter value={profile.stats.stars} />
            <span className="text-xs text-slate-400">Stars</span>
          </div>
          <div className="glass rounded-xl p-3 flex flex-col items-center">
            <FiFolder className="text-purple-400 mb-1" />
            <AnimatedCounter value={profile.stats.projects} />
            <span className="text-xs text-slate-400">Projects</span>
          </div>
        </div>

        {/* Social icons */}
        <div className="flex gap-3 mb-6">
          {Object.entries(profile.social).map(([key, url]) => {
            const Icon = socialIcons[key]
            return (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:scale-110 hover:text-blue-400 transition"
                aria-label={key}
              >
                <Icon />
              </a>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-4">
          <a
            href={profile.resumeUrl}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gradient font-semibold hover:opacity-90 transition"
          >
            <FiDownload /> Download Resume
          </a>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold hover:bg-white/10 transition"
          >
            <FiSend /> Hire Me
          </a>
        </div>
      </motion.div>
    </section>
  )
}

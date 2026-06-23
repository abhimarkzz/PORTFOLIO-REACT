import { FiBookOpen, FiBriefcase, FiTarget } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext'

export default function About() {
  const { profile } = useAppContext()

  return (
    <section id="about" className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        About <span className="gradient-text">Me</span>
      </h2>

      <div className="glass rounded-2xl p-8 space-y-6">
        <p className="text-slate-300 leading-relaxed">
          I'm {profile.name}, a passionate {profile.role.toLowerCase()} focused on building
          high-performance web applications, AI-powered tools, and scalable systems. I love
          solving difficult engineering problems and crafting beautiful, intuitive digital
          experiences.
        </p>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <FiBookOpen className="text-blue-400 mt-1" />
            <div>
              <h3 className="font-semibold">Education</h3>
              <p className="text-sm text-slate-400">B.Tech, Computer Science</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FiBriefcase className="text-purple-400 mt-1" />
            <div>
              <h3 className="font-semibold">Experience</h3>
              <p className="text-sm text-slate-400">Freelancer + Full Stack Developer</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <FiTarget className="text-emerald-400 mt-1" />
            <div>
              <h3 className="font-semibold">Career Goal</h3>
              <p className="text-sm text-slate-400">Build impactful SaaS products at scale</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

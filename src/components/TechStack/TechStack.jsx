import { techStack } from '../../utils/data'
import TechCard from './TechCard'

export default function TechStack() {
  return (
    <section id="tech-stack" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        Tech <span className="gradient-text">Stack</span>
      </h2>

      <div className="space-y-8">
        {Object.entries(techStack).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-sm uppercase tracking-widest text-slate-400 mb-3">{category}</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {items.map((item) => (
                <TechCard key={item} name={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

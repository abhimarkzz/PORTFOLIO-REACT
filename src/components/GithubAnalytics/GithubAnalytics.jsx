import { motion } from 'framer-motion'
import { FiGithub } from 'react-icons/fi'
import { githubAnalytics } from '../../utils/data'

const intensityColors = [
  'bg-white/5',
  'bg-emerald-900',
  'bg-emerald-700',
  'bg-emerald-500',
  'bg-emerald-300',
]

export default function GithubAnalytics() {
  return (
    <section id="github" className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        Github <span className="gradient-text">Analytics</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Contribution heatmap */}
        <div className="glass rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Contribution Heatmap</h3>
          <div className="flex gap-1">
            {githubAnalytics.heatmap[0].map((_, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-1">
                {githubAnalytics.heatmap.map((row, rowIdx) => (
                  <motion.div
                    key={rowIdx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: (colIdx + rowIdx) * 0.005 }}
                    className={`w-3 h-3 rounded-sm ${intensityColors[row[colIdx]]}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-slate-400 mt-2">
            {githubAnalytics.months.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
        </div>

        {/* Languages + repo stats */}
        <div className="glass rounded-2xl p-6 flex flex-col gap-6">
          <div>
            <h3 className="font-semibold mb-4">Languages Used</h3>
            <div className="space-y-3">
              {githubAnalytics.languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{lang.name}</span>
                    <span>{lang.percent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.percent}%` }}
                      transition={{ duration: 1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center flex-1">
            <FiGithub className="text-6xl text-slate-500" />
          </div>
        </div>
      </div>
    </section>
  )
}

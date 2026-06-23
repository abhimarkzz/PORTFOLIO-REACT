import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { useAppContext } from '../context/AppContext'
import ContactForm from '../components/Contact/ContactForm'
import NewsletterForm from '../components/Contact/NewsletterForm'

export default function Contact() {
  const { profile } = useAppContext()

  return (
    <section id="contact" className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
      <h2 className="section-heading">
        Contact <span className="gradient-text">Me</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <FiMail className="text-blue-400" /> {profile.email}
          </div>
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <FiPhone className="text-emerald-400" /> {profile.phone}
          </div>
          <div className="glass rounded-xl p-4 flex items-center gap-3">
            <FiMapPin className="text-purple-400" /> {profile.location}
          </div>

          <div className="glass rounded-xl p-4">
            <h3 className="font-semibold mb-2 text-sm">Newsletter (uncontrolled form)</h3>
            <NewsletterForm />
          </div>
        </div>

        <div className="glass rounded-2xl p-6">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}

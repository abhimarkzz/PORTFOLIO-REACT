import Hero from '../components/Hero/Hero'
import TechStack from '../components/TechStack/TechStack'
import GithubAnalytics from '../components/GithubAnalytics/GithubAnalytics'
import Timeline from '../components/Experience/Timeline'
import Certificates from '../components/Certificates/Certificates'

export default function Home() {
  return (
    <>
      <Hero />
      <TechStack />
      <GithubAnalytics />
      <Timeline />
      <Certificates />
    </>
  )
}

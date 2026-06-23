import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { AppProvider } from '../context/AppContext'
import ProjectCard from '../components/Projects/ProjectCard'

const sampleProject = {
  id: 1,
  title: 'Weather App',
  description: 'Real-time weather forecast app.',
  image: 'https://picsum.photos/seed/weather/600/400',
  tech: ['React', 'API'],
  demo: '#',
  repo: '#',
  category: 'frontend',
}

function renderWithProviders(ui) {
  return render(
    <BrowserRouter>
      <AppProvider>{ui}</AppProvider>
    </BrowserRouter>
  )
}

// Unit Test 1: ProjectCard renders correctly with given project data
describe('ProjectCard', () => {
  it('renders the project title, description and tech tags', () => {
    renderWithProviders(<ProjectCard project={sampleProject} />)

    expect(screen.getByText('Weather App')).toBeInTheDocument()
    expect(screen.getByText('Real-time weather forecast app.')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('API')).toBeInTheDocument()
    expect(screen.getByText(/Live Demo/i)).toBeInTheDocument()
    expect(screen.getByText(/GitHub Repo/i)).toBeInTheDocument()
  })
})

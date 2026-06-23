// Centralised mock data for the portfolio. In a real app this would come
// from an API / CMS - the ProjectsContainer "fetches" from here.

export const profile = {
  name: 'T Abhishek',
  role: 'Full Stack Engineer',
  tagline: 'Building scalable web products that solve real world problems.',
  email: 'abhishek@gmail.com',
  phone: '+91 XXXXXXXXXX',
  location: 'India',
  resumeUrl: '#',
  social: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    twitter: 'https://twitter.com/',
  },
  stats: {
    repositories: 42,
    stars: 320,
    projects: 12,
  },
}

export const techStack = {
  Frontend: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind'],
  Backend: ['Node.js', 'Express'],
  Database: ['MongoDB', 'SQL'],
  Tools: ['Docker', 'Git', 'VS Code'],
}

export const projects = [
  {
    id: 1,
    title: 'Weather App',
    description: 'Real-time weather forecast with interactive maps and 7-day predictions.',
    image: 'https://picsum.photos/seed/weather/600/400',
    tech: ['React', 'API', 'CSS'],
    demo: '#',
    repo: '#',
    category: 'frontend',
  },
  {
    id: 2,
    title: 'Task Manager',
    description: 'Productivity tool for managing tasks, projects and team workflows.',
    image: 'https://picsum.photos/seed/taskmanager/600/400',
    tech: ['React', 'Node.js', 'MongoDB'],
    demo: '#',
    repo: '#',
    category: 'backend',
  },
  {
    id: 3,
    title: 'AI Dashboard',
    description: 'Analytics platform with AI-powered insights and live charts.',
    image: 'https://picsum.photos/seed/aidashboard/600/400',
    tech: ['Python', 'ML', 'FastAPI'],
    demo: '#',
    repo: '#',
    category: 'backend',
  },
  {
    id: 4,
    title: 'Portfolio Builder',
    description: 'Drag-and-drop portfolio site builder with live preview.',
    image: 'https://picsum.photos/seed/portfoliobuilder/600/400',
    tech: ['React', 'Tailwind', 'Framer Motion'],
    demo: '#',
    repo: '#',
    category: 'frontend',
  },
  {
    id: 5,
    title: 'E-Commerce API',
    description: 'RESTful e-commerce backend with auth, cart and payments.',
    image: 'https://picsum.photos/seed/ecommerceapi/600/400',
    tech: ['Node.js', 'Express', 'SQL'],
    demo: '#',
    repo: '#',
    category: 'backend',
  },
  {
    id: 6,
    title: 'Chat Application',
    description: 'Realtime chat app with rooms, typing indicators and themes.',
    image: 'https://picsum.photos/seed/chatapp/600/400',
    tech: ['React', 'Socket.io', 'MongoDB'],
    demo: '#',
    repo: '#',
    category: 'frontend',
  },
]

export const experienceTimeline = [
  { year: '2024', title: 'Learned Programming', description: 'Started my programming journey.' },
  { year: '2025', title: 'Built Full Stack Projects', description: 'Built multiple end-to-end applications.' },
  { year: '2025', title: 'Started Freelancing', description: 'Working with clients on real projects.' },
  { year: '2026', title: 'Building SaaS Products', description: 'Creating scalable products for the future.' },
]

export const certificates = [
  { id: 1, title: 'Web Development', category: 'Certificate', image: 'https://picsum.photos/seed/cert1/300/200', link: '#' },
  { id: 2, title: 'Python', category: 'Certificate', image: 'https://picsum.photos/seed/cert2/300/200', link: '#' },
  { id: 3, title: 'AI / ML', category: 'Certificate', image: 'https://picsum.photos/seed/cert3/300/200', link: '#' },
  { id: 4, title: 'Cloud Computing', category: 'Certificate', image: 'https://picsum.photos/seed/cert4/300/200', link: '#' },
]

export const githubAnalytics = {
  languages: [
    { name: 'JavaScript', percent: 40, color: '#facc15' },
    { name: 'Python', percent: 30, color: '#3b82f6' },
    { name: 'Java', percent: 20, color: '#f97316' },
    { name: 'SQL', percent: 10, color: '#22c55e' },
  ],
  // 7 rows (days) x 20 columns (weeks) of contribution intensity (0-4)
  heatmap: Array.from({ length: 7 }, () =>
    Array.from({ length: 20 }, () => Math.floor(Math.random() * 5))
  ),
  months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
}

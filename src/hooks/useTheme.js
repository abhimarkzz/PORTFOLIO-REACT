import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage'

/**
 * useTheme - custom hook
 * Manages dark/light theme, persists the preference in localStorage,
 * and toggles the `dark` class on <html> so Tailwind's dark: variants apply.
 */
export function useTheme() {
  const [theme, setTheme] = useLocalStorage('portfolio-theme', 'dark')

  useEffect(() => {
    const root = window.document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}

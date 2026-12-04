import { useState, useEffect } from 'react'
import { Moon, Sun } from 'lucide-react'
import './ThemeToggle.css'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  )

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light'
    )
  }, [isDark])

  const toggleTheme = () => {
  setIsDark((prev) => !prev)

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle theme"
    >
      {isDark ? (
        <Sun size={20} strokeWidth={2} />
      ) : (
        <Moon size={20} strokeWidth={2} />
      )}
    </button>
  )
}

export default ThemeToggle





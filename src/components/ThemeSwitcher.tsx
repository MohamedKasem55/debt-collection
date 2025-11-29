import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import styles from './ThemeSwitcher.module.css'

function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      className={styles.switcher}
      onClick={toggleTheme}
      aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
    </button>
  )
}

export default ThemeSwitcher

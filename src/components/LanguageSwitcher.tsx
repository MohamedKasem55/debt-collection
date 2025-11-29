import { useTranslation } from 'react-i18next'
import { Languages } from 'lucide-react'
import { changeLanguage } from '../i18n'
import styles from './LanguageSwitcher.module.css'

function LanguageSwitcher() {
  const { i18n } = useTranslation()

  const toggleLanguage = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar'
    changeLanguage(newLang)
  }

  return (
    <button className={styles.switcher} onClick={toggleLanguage}>
      <Languages size={18} />
      <span>{i18n.language === 'ar' ? 'English' : 'العربية'}</span>
    </button>
  )
}

export default LanguageSwitcher

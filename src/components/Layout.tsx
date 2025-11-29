import { Outlet, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { LayoutDashboard, Users, CreditCard, FileText } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import ThemeSwitcher from './ThemeSwitcher'
import styles from './Layout.module.css'

function Layout() {
  const { t } = useTranslation()

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <h1>{t('sidebar.title')}</h1>
          <span>{t('sidebar.subtitle')}</span>
        </div>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
            end
          >
            <LayoutDashboard size={20} />
            <span>{t('nav.dashboard')}</span>
          </NavLink>
          <NavLink
            to="/debtors"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            <Users size={20} />
            <span>{t('nav.debtors')}</span>
          </NavLink>
          <NavLink
            to="/payments"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            <CreditCard size={20} />
            <span>{t('nav.payments')}</span>
          </NavLink>
          <NavLink
            to="/reports"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ''}`
            }
          >
            <FileText size={20} />
            <span>{t('nav.reports')}</span>
          </NavLink>
        </nav>
        <div className={styles.sidebarFooter}>
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
      </aside>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout

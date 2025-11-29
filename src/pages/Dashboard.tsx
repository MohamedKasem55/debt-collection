import { useTranslation } from 'react-i18next'
import { DollarSign, Users, TrendingUp, AlertCircle } from 'lucide-react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import styles from './Dashboard.module.css'

const monthlyData = [
  { month: 'Jan', collected: 45000, outstanding: 120000 },
  { month: 'Feb', collected: 52000, outstanding: 115000 },
  { month: 'Mar', collected: 48000, outstanding: 118000 },
  { month: 'Apr', collected: 61000, outstanding: 105000 },
  { month: 'May', collected: 55000, outstanding: 110000 },
  { month: 'Jun', collected: 67000, outstanding: 98000 }
]

function Dashboard() {
  const { t } = useTranslation()

  const statusData = [
    { name: t('status.current'), value: 45, color: '#4ade80' },
    { name: t('status.overdue'), value: 30, color: '#fbbf24' },
    { name: t('status.delinquent'), value: 15, color: '#f87171' },
    { name: t('status.collections'), value: 10, color: '#94a3b8' }
  ]

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>{t('dashboard.title')}</h1>
        <p>{t('dashboard.subtitle')}</p>
      </header>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#dcfce7' }}>
            <DollarSign size={24} color="#16a34a" />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>{t('dashboard.totalCollected')}</span>
            <span className={styles.statValue}>$328,000</span>
            <span className={styles.statChange}>+12.5% {t('dashboard.fromLastMonth')}</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#fef3c7' }}>
            <TrendingUp size={24} color="#d97706" />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>{t('dashboard.outstandingDebt')}</span>
            <span className={styles.statValue}>$98,000</span>
            <span className={styles.statChange}>-8.2% {t('dashboard.fromLastMonth')}</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#dbeafe' }}>
            <Users size={24} color="#2563eb" />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>{t('dashboard.activeDebtors')}</span>
            <span className={styles.statValue}>1,234</span>
            <span className={styles.statChange}>+23 {t('dashboard.newThisMonth')}</span>
          </div>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: '#fee2e2' }}>
            <AlertCircle size={24} color="#dc2626" />
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>{t('dashboard.overdueAccounts')}</span>
            <span className={styles.statValue}>156</span>
            <span className={styles.statChange}>-5 {t('dashboard.fromLastWeek')}</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <h3>{t('dashboard.collectionTrends')}</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Area
                  type="monotone"
                  dataKey="collected"
                  stackId="1"
                  stroke="#4ade80"
                  fill="#4ade80"
                  name={t('dashboard.collected')}
                />
                <Area
                  type="monotone"
                  dataKey="outstanding"
                  stackId="2"
                  stroke="#f87171"
                  fill="#f87171"
                  name={t('dashboard.outstanding')}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3>{t('dashboard.debtStatusDistribution')}</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

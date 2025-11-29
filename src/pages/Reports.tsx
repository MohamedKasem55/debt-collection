import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Download, Calendar, TrendingUp, PieChart as PieChartIcon } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts'
import styles from './Reports.module.css'

const monthlyCollections = [
  { month: 'Jul', amount: 42000 },
  { month: 'Aug', amount: 48000 },
  { month: 'Sep', amount: 45000 },
  { month: 'Oct', amount: 52000 },
  { month: 'Nov', amount: 58000 },
  { month: 'Dec', amount: 61000 }
]

const agingReport = [
  { category: '0-30 days', amount: 45000, accounts: 120 },
  { category: '31-60 days', amount: 32000, accounts: 85 },
  { category: '61-90 days', amount: 18000, accounts: 45 },
  { category: '90+ days', amount: 15000, accounts: 32 }
]

function Reports() {
  const { t } = useTranslation()
  const [dateRange, setDateRange] = useState('6months')

  const collectionsByMethod = [
    { name: t('payments.creditCard'), value: 45, color: '#4ade80' },
    { name: t('payments.bankTransfer'), value: 30, color: '#60a5fa' },
    { name: t('payments.cash'), value: 15, color: '#fbbf24' },
    { name: t('payments.check'), value: 10, color: '#f87171' }
  ]

  return (
    <div className={styles.reports}>
      <header className={styles.header}>
        <div>
          <h1>{t('reports.title')}</h1>
          <p>{t('reports.subtitle')}</p>
        </div>
        <div className={styles.headerActions}>
          <select
            className={styles.dateSelect}
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="30days">{t('reports.last30Days')}</option>
            <option value="3months">{t('reports.last3Months')}</option>
            <option value="6months">{t('reports.last6Months')}</option>
            <option value="1year">{t('reports.lastYear')}</option>
          </select>
          <button className={styles.exportButton}>
            <Download size={20} />
            {t('reports.exportReport')}
          </button>
        </div>
      </header>

      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <TrendingUp size={24} />
          </div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiValue}>$306,000</span>
            <span className={styles.kpiLabel}>{t('reports.totalCollections')}</span>
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <Calendar size={24} />
          </div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiValue}>$51,000</span>
            <span className={styles.kpiLabel}>{t('reports.avgMonthly')}</span>
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiIcon}>
            <PieChartIcon size={24} />
          </div>
          <div className={styles.kpiInfo}>
            <span className={styles.kpiValue}>78%</span>
            <span className={styles.kpiLabel}>{t('reports.collectionRate')}</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsRow}>
        <div className={styles.chartCard}>
          <h3>{t('reports.monthlyCollections')}</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyCollections}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="#4ade80" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3>{t('reports.collectionsByMethod')}</h3>
          <div className={styles.chartContainer}>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={collectionsByMethod}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ value }) => `${value}%`}
                >
                  {collectionsByMethod.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={styles.tableCard}>
        <h3>{t('reports.agingReport')}</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('reports.ageCategory')}</th>
              <th>{t('reports.outstandingAmount')}</th>
              <th>{t('reports.numberOfAccounts')}</th>
              <th>{t('reports.percentOfTotal')}</th>
            </tr>
          </thead>
          <tbody>
            {agingReport.map((row) => (
              <tr key={row.category}>
                <td>{row.category}</td>
                <td className={styles.amount}>
                  ${row.amount.toLocaleString()}
                </td>
                <td>{row.accounts}</td>
                <td>
                  {Math.round(
                    (row.amount /
                      agingReport.reduce((sum, r) => sum + r.amount, 0)) *
                      100
                  )}
                  %
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td>
                <strong>{t('reports.total')}</strong>
              </td>
              <td className={styles.amount}>
                <strong>
                  $
                  {agingReport
                    .reduce((sum, r) => sum + r.amount, 0)
                    .toLocaleString()}
                </strong>
              </td>
              <td>
                <strong>
                  {agingReport.reduce((sum, r) => sum + r.accounts, 0)}
                </strong>
              </td>
              <td>
                <strong>100%</strong>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}

export default Reports

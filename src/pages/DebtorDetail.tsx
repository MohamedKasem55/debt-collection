import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Mail, Phone, Calendar, DollarSign } from 'lucide-react'
import { format } from 'date-fns'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts'
import styles from './DebtorDetail.module.css'

const paymentHistory = [
  { date: 'Jan', amount: 500 },
  { date: 'Feb', amount: 750 },
  { date: 'Mar', amount: 500 },
  { date: 'Apr', amount: 1000 },
  { date: 'May', amount: 500 },
  { date: 'Jun', amount: 800 }
]

const transactions = [
  { id: 1, date: new Date('2024-11-15'), amount: 500, type: 'payment' },
  { id: 2, date: new Date('2024-10-15'), amount: 500, type: 'payment' },
  { id: 3, date: new Date('2024-09-15'), amount: 750, type: 'payment' },
  { id: 4, date: new Date('2024-08-15'), amount: 500, type: 'payment' },
  { id: 5, date: new Date('2024-07-01'), amount: 15000, type: 'charge' }
]

function DebtorDetail() {
  const { id: _id } = useParams()
  const { t } = useTranslation()

  return (
    <div className={styles.detail}>
      <Link to="/debtors" className={styles.backLink}>
        <ArrowLeft size={20} />
        {t('debtors.backToDebtors')}
      </Link>

      <div className={styles.grid}>
        <div className={styles.mainInfo}>
          <div className={styles.card}>
            <div className={styles.profileHeader}>
              <div className={styles.avatar}>JS</div>
              <div>
                <h1>John Smith</h1>
                <span className={styles.statusBadge}>{t('status.current')}</span>
              </div>
            </div>

            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <Mail size={18} />
                <span>john.smith@email.com</span>
              </div>
              <div className={styles.contactItem}>
                <Phone size={18} />
                <span>(555) 123-4567</span>
              </div>
              <div className={styles.contactItem}>
                <Calendar size={18} />
                <span>{t('debtors.customerSince')} Jan 2024</span>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <h3>{t('debtorDetail.paymentHistory')}</h3>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={paymentHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value) => `$${value}`} />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#4ade80"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={styles.card}>
            <h3>{t('debtorDetail.transactionHistory')}</h3>
            <div className={styles.transactions}>
              {transactions.map((tx) => (
                <div key={tx.id} className={styles.transaction}>
                  <div className={styles.txInfo}>
                    <span className={styles.txType}>
                      {t(`debtorDetail.${tx.type}`)}
                    </span>
                    <span className={styles.txDate}>
                      {format(tx.date, 'MMM dd, yyyy')}
                    </span>
                  </div>
                  <span
                    className={`${styles.txAmount} ${tx.type === 'payment' ? styles.credit : styles.debit}`}
                  >
                    {tx.type === 'payment' ? '-' : '+'}$
                    {tx.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.card}>
            <h3>{t('debtorDetail.accountSummary')}</h3>
            <div className={styles.summaryItem}>
              <span>{t('debtorDetail.originalDebt')}</span>
              <span className={styles.amount}>$15,000</span>
            </div>
            <div className={styles.summaryItem}>
              <span>{t('debtorDetail.totalPaid')}</span>
              <span className={styles.amount}>$4,050</span>
            </div>
            <div className={styles.summaryItem}>
              <span>{t('debtorDetail.remainingBalance')}</span>
              <span className={`${styles.amount} ${styles.highlight}`}>
                $10,950
              </span>
            </div>
          </div>

          <div className={styles.card}>
            <h3>{t('debtorDetail.quickActions')}</h3>
            <div className={styles.actions}>
              <button className={styles.actionBtn}>
                <DollarSign size={18} />
                {t('debtorDetail.recordPayment')}
              </button>
              <button className={`${styles.actionBtn} ${styles.secondary}`}>
                <Mail size={18} />
                {t('debtorDetail.sendReminder')}
              </button>
              <button className={`${styles.actionBtn} ${styles.secondary}`}>
                <Phone size={18} />
                {t('debtorDetail.logCall')}
              </button>
            </div>
          </div>

          <div className={styles.card}>
            <h3>{t('debtorDetail.notes')}</h3>
            <div className={styles.notes}>
              <p>Customer has been responsive to payment reminders. Prefers email communication.</p>
              <span className={styles.noteDate}>{t('debtorDetail.lastUpdated')}: Nov 15, 2024</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DebtorDetail

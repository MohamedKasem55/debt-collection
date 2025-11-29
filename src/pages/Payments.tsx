import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Search, Filter, Download } from 'lucide-react'
import { format } from 'date-fns'
import styles from './Payments.module.css'

interface Payment {
  id: string
  debtorName: string
  amount: number
  date: Date
  method: 'card' | 'bank' | 'cash' | 'check'
  status: 'completed' | 'pending' | 'failed'
  reference: string
}

const mockPayments: Payment[] = [
  {
    id: '1',
    debtorName: 'John Smith',
    amount: 500,
    date: new Date('2024-11-20'),
    method: 'card',
    status: 'completed',
    reference: 'PAY-001234'
  },
  {
    id: '2',
    debtorName: 'Sarah Johnson',
    amount: 750,
    date: new Date('2024-11-19'),
    method: 'bank',
    status: 'completed',
    reference: 'PAY-001235'
  },
  {
    id: '3',
    debtorName: 'Michael Brown',
    amount: 1000,
    date: new Date('2024-11-18'),
    method: 'card',
    status: 'pending',
    reference: 'PAY-001236'
  },
  {
    id: '4',
    debtorName: 'Emily Davis',
    amount: 250,
    date: new Date('2024-11-17'),
    method: 'cash',
    status: 'completed',
    reference: 'PAY-001237'
  },
  {
    id: '5',
    debtorName: 'Robert Wilson',
    amount: 2000,
    date: new Date('2024-11-16'),
    method: 'check',
    status: 'failed',
    reference: 'PAY-001238'
  },
  {
    id: '6',
    debtorName: 'Lisa Anderson',
    amount: 800,
    date: new Date('2024-11-15'),
    method: 'bank',
    status: 'completed',
    reference: 'PAY-001239'
  }
]

const statusColors: Record<Payment['status'], string> = {
  completed: '#4ade80',
  pending: '#fbbf24',
  failed: '#f87171'
}

function Payments() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const methodLabels: Record<Payment['method'], string> = {
    card: t('payments.creditCard'),
    bank: t('payments.bankTransfer'),
    cash: t('payments.cash'),
    check: t('payments.check')
  }

  const filteredPayments = mockPayments.filter((payment) => {
    const matchesSearch =
      payment.debtorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.reference.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || payment.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalAmount = filteredPayments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  return (
    <div className={styles.payments}>
      <header className={styles.header}>
        <div>
          <h1>{t('payments.title')}</h1>
          <p>{t('payments.subtitle')}</p>
        </div>
        <button className={styles.exportButton}>
          <Download size={20} />
          {t('common.export')}
        </button>
      </header>

      <div className={styles.summary}>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>{t('payments.totalCollected')}</span>
          <span className={styles.summaryValue}>
            ${totalAmount.toLocaleString()}
          </span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>{t('payments.transactions')}</span>
          <span className={styles.summaryValue}>{filteredPayments.length}</span>
        </div>
        <div className={styles.summaryCard}>
          <span className={styles.summaryLabel}>{t('payments.successRate')}</span>
          <span className={styles.summaryValue}>
            {Math.round(
              (filteredPayments.filter((p) => p.status === 'completed').length /
                filteredPayments.length) *
                100
            )}
            %
          </span>
        </div>
      </div>

      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <Search size={20} />
          <input
            type="text"
            placeholder={t('payments.searchPlaceholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className={styles.filterBox}>
          <Filter size={20} />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">{t('payments.allStatus')}</option>
            <option value="completed">{t('status.completed')}</option>
            <option value="pending">{t('status.pending')}</option>
            <option value="failed">{t('status.failed')}</option>
          </select>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('payments.reference')}</th>
              <th>{t('payments.debtor')}</th>
              <th>{t('payments.amount')}</th>
              <th>{t('payments.method')}</th>
              <th>{t('payments.date')}</th>
              <th>{t('payments.status')}</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment) => (
              <tr key={payment.id}>
                <td className={styles.reference}>{payment.reference}</td>
                <td>{payment.debtorName}</td>
                <td className={styles.amount}>
                  ${payment.amount.toLocaleString()}
                </td>
                <td>{methodLabels[payment.method]}</td>
                <td>{format(payment.date, 'MMM dd, yyyy')}</td>
                <td>
                  <span
                    className={styles.status}
                    style={{ background: statusColors[payment.status] }}
                  >
                    {t(`status.${payment.status}`)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Payments

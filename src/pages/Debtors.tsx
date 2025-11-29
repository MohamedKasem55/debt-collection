import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, Filter, Plus, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import styles from './Debtors.module.css'

interface Debtor {
  id: string
  name: string
  email: string
  phone: string
  totalDebt: number
  status: 'current' | 'overdue' | 'delinquent' | 'collections'
  lastPayment: Date | null
}

const mockDebtors: Debtor[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    totalDebt: 15000,
    status: 'current',
    lastPayment: new Date('2024-11-15')
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '(555) 234-5678',
    totalDebt: 8500,
    status: 'overdue',
    lastPayment: new Date('2024-10-01')
  },
  {
    id: '3',
    name: 'Michael Brown',
    email: 'm.brown@email.com',
    phone: '(555) 345-6789',
    totalDebt: 22000,
    status: 'delinquent',
    lastPayment: new Date('2024-08-20')
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.d@email.com',
    phone: '(555) 456-7890',
    totalDebt: 5200,
    status: 'current',
    lastPayment: new Date('2024-11-20')
  },
  {
    id: '5',
    name: 'Robert Wilson',
    email: 'r.wilson@email.com',
    phone: '(555) 567-8901',
    totalDebt: 31000,
    status: 'collections',
    lastPayment: null
  }
]

const statusColors: Record<Debtor['status'], string> = {
  current: '#4ade80',
  overdue: '#fbbf24',
  delinquent: '#f87171',
  collections: '#94a3b8'
}

function Debtors() {
  const { t } = useTranslation()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredDebtors = mockDebtors.filter((debtor) => {
    const matchesSearch =
      debtor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      debtor.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || debtor.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusLabel = (status: Debtor['status']) => {
    return t(`status.${status}`)
  }

  return (
    <div className={styles.debtors}>
      <header className={styles.header}>
        <div>
          <h1>{t('debtors.title')}</h1>
          <p>{t('debtors.subtitle')}</p>
        </div>
        <button className={styles.addButton}>
          <Plus size={20} />
          {t('debtors.addDebtor')}
        </button>
      </header>

      <div className={styles.filters}>
        <div className={styles.searchBox}>
          <Search size={20} />
          <input
            type="text"
            placeholder={t('debtors.searchPlaceholder')}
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
            <option value="all">{t('debtors.allStatus')}</option>
            <option value="current">{t('status.current')}</option>
            <option value="overdue">{t('status.overdue')}</option>
            <option value="delinquent">{t('status.delinquent')}</option>
            <option value="collections">{t('status.collections')}</option>
          </select>
        </div>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>{t('debtors.name')}</th>
              <th>{t('debtors.contact')}</th>
              <th>{t('debtors.totalDebt')}</th>
              <th>{t('debtors.status')}</th>
              <th>{t('debtors.lastPayment')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredDebtors.map((debtor) => (
              <tr key={debtor.id}>
                <td>
                  <span className={styles.name}>{debtor.name}</span>
                </td>
                <td>
                  <div className={styles.contact}>
                    <span>{debtor.email}</span>
                    <span>{debtor.phone}</span>
                  </div>
                </td>
                <td className={styles.debt}>
                  ${debtor.totalDebt.toLocaleString()}
                </td>
                <td>
                  <span
                    className={styles.status}
                    style={{ background: statusColors[debtor.status] }}
                  >
                    {getStatusLabel(debtor.status)}
                  </span>
                </td>
                <td>
                  {debtor.lastPayment
                    ? format(debtor.lastPayment, 'MMM dd, yyyy')
                    : t('debtors.noPayments')}
                </td>
                <td>
                  <Link to={`/debtors/${debtor.id}`} className={styles.viewLink}>
                    {t('common.view')} <ChevronRight size={16} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Debtors

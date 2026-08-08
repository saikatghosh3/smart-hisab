'use client'

import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Download,
  Pencil,
  Plus,
  TrendingUp,
  UserRound,
} from 'lucide-react'
import { accounts, customers } from '../../lib/data'
import { initials, money } from '../../lib/format'
import AccountModal from '../account-modal'
import EditCustomerModal from '../edit-customer-modal'
import {
  PageHeader,
  Pagination,
  SearchToolbar,
  Status,
  SummaryCard,
  usePagination,
} from '../shared'

export default function CustomersPage() {
  const [customerList, setCustomerList] = useState(customers)
  const [query, setQuery] = useState('')
  const [activeAccount, setActiveAccount] = useState(null)
  const [editingCustomer, setEditingCustomer] = useState(null)

  const filtered = customerList.filter((customer) =>
    `${customer.name} ${customer.phone}`.toLowerCase().includes(query.toLowerCase())
  )

  const paged = usePagination(filtered, 6, query)

  const withBalances = customerList.filter((customer) => customer.due)
  const averageBalance = withBalances.length
    ? money.format(withBalances.reduce((sum, customer) => sum + customer.due, 0) / withBalances.length)
    : money.format(0)

  const openAccount = (customer) => {
    const base = accounts.find((account) => account.name === customer.name)
    setActiveAccount(
      base
        ? {
            ...base,
            name: customer.name,
            phone: customer.phone,
            summary: { ...base.summary, totalDue: customer.due },
          }
        : null
    )
  }

  const handleSaveCustomer = (updated) => {
    setCustomerList((list) =>
      list.map((customer) => (customer === editingCustomer ? { ...customer, ...updated } : customer))
    )
    setEditingCustomer(null)
  }

  return (
    <>
      <PageHeader
        title="Customers"
        subtitle="Your customer directory and outstanding account balances."
        action={
          <button className="button primary">
            <Plus size={17} />
            Add customer
          </button>
        }
      />

      <div className="summary-grid">
        <SummaryCard
          label="Active customers"
          value={customerList.length}
          detail="Across workspace"
          tone="blue"
          icon={UserRound}
        />
        <SummaryCard
          label="With balances"
          value={withBalances.length}
          detail="Need follow-up"
          tone="red"
          icon={AlertCircle}
        />
        <SummaryCard
          label="Collected this month"
          value={money.format(97800)}
          detail="From 34 payments"
          tone="green"
          icon={CheckCircle2}
        />
        <SummaryCard
          label="Average balance"
          value={averageBalance}
          detail="Per open account"
          tone="purple"
          icon={TrendingUp}
        />
      </div>

      <section className="ledger-section">
        <div className="section-heading ledger-heading">
          <div>
            <h2>Customer directory</h2>
            <p>
              Showing {filtered.length} of {customerList.length} customers
            </p>
          </div>
          <button className="button secondary">
            <Download size={15} />
            Export
          </button>
        </div>

        <SearchToolbar
          placeholder="Search by name or phone..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Customer</th>
                <th>Open balance</th>
                <th>Total entries</th>
                <th>Last activity</th>
                <th>Account</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {paged.rows.map((customer) => (
                <tr key={customer.name}>
                  <td>
                    <div className="customer-cell">
                      <div className="customer-avatar">{initials(customer.name)}</div>
                      <div>
                        <strong>{customer.name}</strong>
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className={customer.due ? 'amount-cell due-amount' : 'amount-cell'}>
                    {money.format(customer.due)}
                  </td>
                  <td>{customer.entries}</td>
                  <td>{customer.last}</td>
                  <td>
                    <Status>{customer.due ? 'Due' : 'Paid'}</Status>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button
                        className="icon-button"
                        aria-label={`Edit ${customer.name}`}
                        onClick={() => setEditingCustomer(customer)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button className="sms-button" onClick={() => openAccount(customer)}>
                        View account <ChevronRight size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination {...paged} total={filtered.length} onPageChange={paged.setPage} />
      </section>

      {activeAccount && (
        <AccountModal account={activeAccount} onClose={() => setActiveAccount(null)} />
      )}

      {editingCustomer && (
        <EditCustomerModal
          customer={editingCustomer}
          onClose={() => setEditingCustomer(null)}
          onSave={handleSaveCustomer}
        />
      )}
    </>
  )
}

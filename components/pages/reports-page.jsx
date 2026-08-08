'use client'

import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  TrendingUp,
} from 'lucide-react'
import { customers } from '../../lib/data'
import { initials, money } from '../../lib/format'
import { PageHeader, SummaryCard } from '../shared'

const monthlyData = [
  { month: 'May', due: 46200, paid: 78100 },
  { month: 'Jun', due: 59300, paid: 92400 },
  { month: 'Jul', due: 53800, paid: 106700 },
  { month: 'Aug', due: 68400, paid: 114200 },
  { month: 'Sep', due: 72200, paid: 121800 },
  { month: 'Oct', due: 66500, paid: 97800 },
]

const maxValue = Math.ceil(
  Math.max(...monthlyData.map((item) => Math.max(item.due, item.paid))) * 1.15
)

const topBalances = customers
  .filter((customer) => customer.due)
  .sort((a, b) => b.due - a.due)
  .slice(0, 5)

const topTotal = topBalances.reduce((sum, customer) => sum + customer.due, 0)

export default function ReportsPage() {
  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Understand collection performance and open customer balances."
        action={
          <button className="button secondary">
            <Download size={15} />
            Export report
          </button>
        }
      />

      <div className="summary-grid">
        <SummaryCard
          label="Collected this month"
          value={money.format(97800)}
          detail="Up 12.4% from September"
          tone="green"
          icon={CheckCircle2}
        />
        <SummaryCard
          label="Outstanding"
          value={money.format(66500)}
          detail="Across 11 customers"
          tone="red"
          icon={AlertCircle}
        />
        <SummaryCard
          label="Collection rate"
          value="59.5%"
          detail="October performance"
          tone="blue"
          icon={TrendingUp}
        />
        <SummaryCard
          label="Total entries"
          value="82"
          detail="Across 6 months"
          tone="purple"
          icon={FileText}
        />
      </div>

      <section className="report-grid">
        <article className="ledger-section report-card">
          <div className="section-heading ledger-heading">
            <div>
              <h2>Due vs collected</h2>
              <p>Monthly transaction totals in BDT.</p>
            </div>
          </div>

          <div className="chart-wrap">
            <div className="chart-grid" aria-hidden="true">
              <i style={{ bottom: '0%' }} />
              <i style={{ bottom: '25%' }} />
              <i style={{ bottom: '50%' }} />
              <i style={{ bottom: '75%' }} />
            </div>
            <div className="chart-area">
              {monthlyData.map((item) => (
                <div className="chart-column" key={item.month}>
                  <div className="bars">
                    <div
                      className="bar paid-bar"
                      style={{ height: `${(item.paid / maxValue) * 100}%` }}
                    >
                      <span className="bar-tooltip">{money.format(item.paid)}</span>
                    </div>
                    <div
                      className="bar due-bar"
                      style={{ height: `${(item.due / maxValue) * 100}%` }}
                    >
                      <span className="bar-tooltip">{money.format(item.due)}</span>
                    </div>
                  </div>
                  <span className="chart-month">{item.month}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="chart-legend">
            <span>
              <i className="legend-dot paid-dot" />
              Collected
            </span>
            <span>
              <i className="legend-dot due-dot" />
              Due
            </span>
          </div>
        </article>

        <article className="ledger-section report-card">
          <div className="section-heading ledger-heading">
            <div>
              <h2>Top open balances</h2>
              <p>Customers requiring follow-up.</p>
            </div>
          </div>

          <div className="rank-list">
            {topBalances.map((customer, index) => {
              const share = Math.round((customer.due / topTotal) * 100)
              return (
                <div className="rank-item" key={customer.name}>
                  <span className="rank-badge">{index + 1}</span>
                  <div className="rank-avatar">{initials(customer.name)}</div>
                  <div className="rank-name">
                    <strong>{customer.name}</strong>
                    <span>{customer.entries} SmartHisab entries</span>
                    <div className="rank-track">
                      <i style={{ width: `${share}%` }} />
                    </div>
                  </div>
                  <div className="rank-amount">
                    <strong>{money.format(customer.due)}</strong>
                    <span>{share}% of total</span>
                  </div>
                </div>
              )
            })}
          </div>
        </article>
      </section>
    </>
  )
}

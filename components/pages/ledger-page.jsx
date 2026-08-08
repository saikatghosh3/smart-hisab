'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Plus, Send, UserRound } from 'lucide-react'
import { customers, entries } from '../../lib/data'
import { money } from '../../lib/format'
import { PageHeader, SearchToolbar, SummaryCard, Table } from '../shared'

export default function LedgerPage() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All entries')

  const filtered = entries.filter(
    (entry) =>
      `${entry.customer} ${entry.id} ${entry.phone}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === 'All entries' || entry.status === filter)
  )

  const totalDue = entries
    .filter((entry) => entry.status === 'Due')
    .reduce((sum, entry) => sum + entry.amount, 0)

  const totalPaid = entries
    .filter((entry) => entry.status === 'Paid')
    .reduce((sum, entry) => sum + entry.amount, 0)

  return (
    <>
      <PageHeader
        title="SmartHisab overview"
        subtitle="Keep track of what is due, what is paid, and who needs a reminder."
        action={
          <Link className="button primary" href="#new-entry">
            <Plus size={17} />
            New entry
          </Link>
        }
      />

      <div className="summary-grid">
        <SummaryCard
          label="Total due"
          value={money.format(totalDue)}
          detail="Open balances"
          tone="red"
          icon={AlertCircle}
        />
        <SummaryCard
          label="Collected"
          value={money.format(totalPaid)}
          detail="This month"
          tone="green"
          icon={CheckCircle2}
        />
        <SummaryCard
          label="Customers"
          value={customers.length}
          detail="Active accounts"
          tone="blue"
          icon={UserRound}
        />
        <SummaryCard
          label="SMS reminders"
          value="18"
          detail="Sent this month"
          tone="purple"
          icon={Send}
        />
      </div>

      <section className="entry-card" id="new-entry">
        <div className="section-heading">
          <div>
            <h2>Add SmartHisab entry</h2>
            <p>Record a due or paid transaction for a customer.</p>
          </div>
         
        </div>

        <div className="form-grid">
          <label>
            Customer name
            <input placeholder="e.g. Rahim Traders" />
          </label>
          <label>
            Phone number
            <div className="input-prefix">
              <span>+880</span>
              <input placeholder="1712345678" />
            </div>
          </label>
          <label>
            Amount (BDT)
            <input type="number" placeholder="0" />
          </label>
          <label>
            Entry type
            <select defaultValue="Due">
              <option>Due</option>
              <option>Paid</option>
            </select>
          </label>
          <label>
            Date
            <input type="date" defaultValue="2024-10-29" />
          </label>
          <label className="note-field">
            Note (optional)
            <input placeholder="Add a short note" />
          </label>
        </div>

        <div className="form-footer">
          <div className="button-row">
            <button className="button secondary">Save entry</button>
            <button className="button primary">
              <Send size={15} />
              Save &amp; send SMS
            </button>
          </div>
        </div>
      </section>

      <section className="ledger-section">
        <div className="section-heading ledger-heading">
          <div>
            <h2>Recent transactions</h2>
            <p>{filtered.length} entries in your SmartHisab</p>
          </div>
          <button className="sort-button">Newest first</button>
        </div>

        <SearchToolbar
          placeholder="Search customers or reference..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        >
          <div className="filter-tabs">
            {['All entries', 'Due', 'Paid'].map((item) => (
              <button
                key={item}
                className={filter === item ? 'selected' : ''}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </SearchToolbar>

        <Table rows={filtered} resetKey={`${query}-${filter}`} />
      </section>
    </>
  )
}

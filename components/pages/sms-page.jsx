'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle2, MessageSquare, Send } from 'lucide-react'
import { smsActivity } from '../../lib/data'
import { initials } from '../../lib/format'
import {
  PageHeader,
  Pagination,
  SearchToolbar,
  Status,
  SummaryCard,
  usePagination,
} from '../shared'

export default function SmsPage() {
  const [query, setQuery] = useState('')

  const filtered = smsActivity.filter((sms) =>
    `${sms.customer} ${sms.id} ${sms.message}`.toLowerCase().includes(query.toLowerCase())
  )

  const paged = usePagination(filtered, 6, query)

  return (
    <>
      <PageHeader
        title="SMS activity"
        subtitle="Review reminder delivery and message history for your customers."
        action={
          <button className="button primary">
            <Send size={16} />
            Send reminder
          </button>
        }
      />

      <div className="summary-grid">
        <SummaryCard
          label="Messages sent"
          value="18"
          detail="This month"
          tone="purple"
          icon={Send}
        />
        <SummaryCard
          label="Delivered"
          value="16"
          detail="88.9% delivery rate"
          tone="green"
          icon={CheckCircle2}
        />
        <SummaryCard
          label="Failed"
          value="2"
          detail="Need review"
          tone="red"
          icon={AlertCircle}
        />
        <SummaryCard
          label="Credits remaining"
          value="742"
          detail="BulkSMSBD balance"
          tone="blue"
          icon={MessageSquare}
        />
      </div>

      <section className="ledger-section">
        <div className="section-heading ledger-heading">
          <div>
            <h2>Message history</h2>
            <p>All outbound SMS activity from your workspace.</p>
          </div>
          <button className="filter-button">Filter activity</button>
        </div>

        <SearchToolbar
          placeholder="Search messages or customers..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Message ID</th>
                <th>Recipient</th>
                <th>Message</th>
                <th>Status</th>
                <th>Sent at</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {paged.rows.map((sms) => (
                <tr key={sms.id}>
                  <td>
                    <strong className="reference">{sms.id}</strong>
                  </td>
                  <td>
                    <div className="customer-cell">
                      <div className="customer-avatar">{initials(sms.customer)}</div>
                      <div>
                        <strong>{sms.customer}</strong>
                        <span>{sms.phone}</span>
                      </div>
                    </div>
                  </td>
                  <td className="message-cell">{sms.message}</td>
                  <td>
                    <Status>{sms.status}</Status>
                  </td>
                  <td>{sms.sent}</td>
                  <td>
                    {sms.status === 'Failed' && (
                      <button className="sms-button">
                        <Send size={14} />
                        Retry
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination {...paged} total={filtered.length} onPageChange={paged.setPage} />
      </section>
    </>
  )
}

'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, Search, Send } from 'lucide-react'
import { initials, money } from '../lib/format'

export function SummaryCard({ label, value, detail, tone, icon: Icon }) {
  return (
    <article className={`summary-card ${tone}`}>
      <span className="summary-accent" aria-hidden="true" />
      <div className="summary-top">
        <p className="eyebrow">{label}</p>
        <span className="summary-icon">
          <Icon size={16} />
        </span>
      </div>
      <p className="summary-value">{value}</p>
      <p className="summary-detail">{detail}</p>
    </article>
  )
}

export function Status({ children }) {
  return (
    <span className={`status ${children.toLowerCase()}`}>
      <i />
      {children}
    </span>
  )
}

export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      {action}
    </div>
  )
}

export function SearchToolbar({ placeholder, value, onChange, children }) {
  return (
    <div className="toolbar">
      <div className="search-box">
        <Search size={17} />
        <input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-label={placeholder}
        />
      </div>
      {children}
    </div>
  )
}

export function Pagination({ page, pages, total, pageSize, onPageChange }) {
  const start = total ? (page - 1) * pageSize + 1 : 0
  const end = Math.min(page * pageSize, total)

  return (
    <div className="table-footer">
      <span>
        Showing {start}–{end} of {total}
      </span>

      <div className="pagination">
        <button
          className="icon-button"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft size={15} />
        </button>

        {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
          <button
            key={number}
            className={page === number ? 'current' : ''}
            onClick={() => onPageChange(number)}
            aria-label={`Page ${number}`}
          >
            {number}
          </button>
        ))}

        <button
          className="icon-button"
          disabled={page === pages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          <ChevronRight size={15} />
        </button>
      </div>
    </div>
  )
}

export function usePagination(rows, pageSize = 6, resetKey = '') {
  const [page, setPage] = useState(1)
  const pages = Math.max(1, Math.ceil(rows.length / pageSize))

  useEffect(() => {
    const frame = requestAnimationFrame(() => setPage(1))
    return () => cancelAnimationFrame(frame)
  }, [resetKey])

  const currentPage = Math.min(page, pages)
  const start = (currentPage - 1) * pageSize

  return {
    page: currentPage,
    pages,
    rows: rows.slice(start, start + pageSize),
    setPage,
    pageSize,
  }
}

export function Table({ rows, resetKey }) {
  const paged = usePagination(rows, 6, resetKey)

  return (
    <>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Reference</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Note</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {paged.rows.map((entry) => (
              <tr key={entry.id}>
                <td>
                  <strong className="reference">{entry.id}</strong>
                </td>
                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar">{initials(entry.customer)}</div>
                    <div>
                      <strong>{entry.customer}</strong>
                      <span>{entry.phone}</span>
                    </div>
                  </div>
                </td>
                <td className="amount-cell">{money.format(entry.amount)}</td>
                <td>
                  <Status>{entry.status}</Status>
                </td>
                <td className="date-cell">{entry.date}</td>
                <td className="note-cell">{entry.note}</td>
                <td>
                  <button className="sms-button">
                    <Send size={14} />
                    Send SMS
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!rows.length && <div className="empty-state">No entries match your search.</div>}
      </div>

      <Pagination {...paged} total={rows.length} onPageChange={paged.setPage} />
    </>
  )
}

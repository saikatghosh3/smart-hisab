'use client'

import { useEffect } from 'react'
import {
  Banknote,
  CalendarDays,
  CheckCircle2,
  FileText,
  Send,
  X,
} from 'lucide-react'
import { initials, money } from '../lib/format'
import { Status } from './shared'

export default function AccountModal({ account, onClose }) {
  const { name, phone, type, since, summary, transactions } = account

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="account-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`${name} account`}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div className="modal-profile">
            <div className="modal-avatar">{initials(name)}</div>
            <div>
              <h3>{name}</h3>
              <span>
                {phone} · {type} · Since {since}
              </span>
            </div>
          </div>
          <button className="icon-button modal-close" onClick={onClose} aria-label="Close account">
            <X size={18} />
          </button>
        </div>

        <div className="modal-summary">
          <div className="account-stat due">
            <span className="stat-icon">
              <Banknote size={15} />
            </span>
            <div>
              <p>Open balance</p>
              <strong>{money.format(summary.totalDue)}</strong>
            </div>
          </div>
          <div className="account-stat">
            <span className="stat-icon">
              <CheckCircle2 size={15} />
            </span>
            <div>
              <p>Total collected</p>
              <strong>{money.format(summary.totalPaid)}</strong>
            </div>
          </div>
          <div className="account-stat">
            <span className="stat-icon">
              <FileText size={15} />
            </span>
            <div>
              <p>Entries</p>
              <strong>{summary.entries}</strong>
            </div>
          </div>
          <div className="account-stat">
            <span className="stat-icon">
              <CalendarDays size={15} />
            </span>
            <div>
              <p>Last activity</p>
              <strong>{summary.lastActivity}</strong>
            </div>
          </div>
        </div>

        <div className="modal-section">
          <div className="section-heading">
            <div>
              <h2>Recent transactions</h2>
              <p>{transactions.length} recorded on this account</p>
            </div>
            <button className="button secondary">Export</button>
          </div>

          <div className="account-tx table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id}>
                    <td>
                      <strong className="reference">{tx.id}</strong>
                    </td>
                    <td className="date-cell">{tx.date}</td>
                    <td>
                      <Status>{tx.type}</Status>
                    </td>
                    <td className="amount-cell">{money.format(tx.amount)}</td>
                    <td className="note-cell">{tx.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="modal-footer">
          <button className="button secondary">
            <Send size={15} />
            Send reminder
          </button>
          <button className="button primary">
            <CheckCircle2 size={15} />
            Record payment
          </button>
        </div>
      </div>
    </div>
  )
}

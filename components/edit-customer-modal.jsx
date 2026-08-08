'use client'

import { useEffect, useState } from 'react'
import { Save, X } from 'lucide-react'

export default function EditCustomerModal({ customer, onClose, onSave }) {
  const [name, setName] = useState(customer.name)
  const [phone, setPhone] = useState(customer.phone)
  const [status, setStatus] = useState(customer.due ? 'Due' : 'Paid')
  const [due, setDue] = useState(customer.due)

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

  const handleStatusChange = (event) => {
    const next = event.target.value
    setStatus(next)
    if (next === 'Paid') setDue(0)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) return
    onSave({
      name: trimmedName,
      phone: phone.trim() || customer.phone,
      due: status === 'Paid' ? 0 : Math.max(0, Number(due) || 0),
    })
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <form
        className="account-modal edit-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Edit ${customer.name}`}
        onClick={(event) => event.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="modal-header">
          <div className="modal-heading">
            <h3>Edit customer</h3>
            <span>Update the account status and balance manually.</span>
          </div>
          <button
            type="button"
            className="icon-button modal-close"
            onClick={onClose}
            aria-label="Close edit"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-fields">
          <label>
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Customer name"
            />
          </label>
          <label>
            Phone
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="8801xxxxxxxxx"
            />
          </label>
          <label>
            Status
            <select value={status} onChange={handleStatusChange}>
              <option value="Due">Due</option>
              <option value="Paid">Paid</option>
            </select>
          </label>
          <label>
            Due amount (BDT)
            <input
              type="number"
              min="0"
              value={due}
              disabled={status === 'Paid'}
              onChange={(event) => setDue(event.target.value)}
              placeholder="0"
            />
          </label>
        </div>

        <div className="modal-footer">
          <button type="button" className="button secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="button primary">
            <Save size={15} />
            Save changes
          </button>
        </div>
      </form>
    </div>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  AlertTriangle,
  ArrowUp,
  Bell,
  CheckCircle2,
  ChevronRight,
  CircleDollarSign,
  FileText,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Send,
  Settings,
  UserRound,
  X,
} from 'lucide-react'
import { customers, notifications } from '../lib/data'
import CustomersPage from './pages/customers-page'
import LedgerPage from './pages/ledger-page'
import ReportsPage from './pages/reports-page'
import SettingsPage from './pages/settings-page'
import SmsPage from './pages/sms-page'
import { AppNameProvider, useAppName } from './app-name-context'

const navItems = [
  { href: '/ledger', label: 'SmartHisab overview', icon: LayoutDashboard },
  { href: '/customers', label: 'Customers', icon: UserRound, count: customers.length },
  { href: '/sms-activity', label: 'SMS activity', icon: MessageSquare },
  { href: '/reports', label: 'Reports', icon: FileText },
]

const notificationMeta = {
  payment: { icon: CheckCircle2, tone: 'green' },
  delivered: { icon: Send, tone: 'blue' },
  failed: { icon: AlertTriangle, tone: 'red' },
  report: { icon: FileText, tone: 'purple' },
}

function Sidebar({ open, onClose }) {
  const pathname = usePathname()
  const { name } = useAppName()

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand">
        <div className="brand-mark">
          <CircleDollarSign size={19} />
        </div>
        <div className="brand-text">
          <span className="brand-name">{name}</span>
          <span className="brand-tagline">Debt smart &amp; simple</span>
        </div>
        <button className="mobile-close icon-button" onClick={onClose} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      <div className="workspace">
        <span>WORKSPACE</span>
        <strong>Dhaka operations</strong>
      </div>

      <nav aria-label="Main navigation">
        {navItems.map(({ href, label, icon: Icon, count }) => (
          <Link
            key={href}
            href={href}
            onClick={onClose}
            className={`nav-item ${pathname === href ? 'active' : ''}`}
          >
            <Icon size={18} />
            {label}
            {count && <span className="nav-count">{count}</span>}
          </Link>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <Link
          href="/settings"
          onClick={onClose}
          className={`nav-item ${pathname === '/settings' ? 'active' : ''}`}
        >
          <Settings size={18} />
          Settings
        </Link>

        <div className="profile">
          <div className="avatar">AK</div>
          <div>
            <strong>Arif Khan</strong>
            <span>Administrator</span>
          </div>
          <ChevronRight size={15} />
        </div>
      </div>
    </aside>
  )
}

function Notifications({ onClose }) {
  const [items, setItems] = useState(notifications)
  const panelRef = useRef(null)
  const unreadCount = items.filter((item) => item.unread).length

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) onClose()
    }
    const handleEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [onClose])

  const markAllRead = () =>
    setItems(items.map((item) => ({ ...item, unread: false })))

  const markRead = (id) =>
    setItems(items.map((item) => (item.id === id ? { ...item, unread: false } : item)))

  return (
    <div className="notification-panel" ref={panelRef} role="dialog" aria-label="Notifications">
      <div className="notification-head">
        <div>
          <strong>Notifications</strong>
          <span>
            {unreadCount > 0
              ? `${unreadCount} unread update${unreadCount === 1 ? '' : 's'}`
              : 'You are all caught up'}
          </span>
        </div>
        <div className="notification-head-actions">
          {unreadCount > 0 && (
            <button className="text-button" onClick={markAllRead}>
              Mark all read
            </button>
          )}
          <button
            className="icon-button notification-close"
            onClick={onClose}
            aria-label="Close notifications"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="notification-list">
        {items.map((item) => {
          const meta = notificationMeta[item.type] || notificationMeta.report
          const Icon = meta.icon

          return (
            <button
              className={`notification-item ${item.unread ? 'unread' : ''}`}
              key={item.id}
              onClick={() => markRead(item.id)}
            >
              <span className={`notification-icon ${meta.tone}`}>
                <Icon size={14} />
              </span>
              <span className="notification-body">
                <strong>{item.title}</strong>
                <small>{item.detail}</small>
                <span className="notification-meta">
                  <em>{item.time}</em>
                  {item.unread && <span className="unread-badge">New</span>}
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Topbar({ onMenu, title }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const unread = notifications.filter((item) => item.unread).length

  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={onMenu} aria-label="Open menu">
        <Menu size={19} />
      </button>

      <div className="breadcrumb">
        <span>Workspace</span>
        <span>/</span>
        <strong>{title}</strong>
      </div>

      <div className="top-actions">
        <div className="notification-wrap">
          <button
            className="icon-button notification"
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen(!notificationsOpen)}
          >
            <Bell size={19} />
            {unread > 0 && <i />}
          </button>
          {notificationsOpen && <Notifications onClose={() => setNotificationsOpen(false)} />}
        </div>
        <div className="top-avatar">AK</div>
      </div>
    </header>
  )
}

const pages = {
  '/ledger': ['SmartHisab overview', LedgerPage],
  '/customers': ['Customers', CustomersPage],
  '/sms-activity': ['SMS activity', SmsPage],
  '/reports': ['Reports', ReportsPage],
  '/settings': ['Settings', SettingsPage],
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <button
      className={`scroll-top ${visible ? 'visible' : ''}`}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <ArrowUp size={16} />
    </button>
  )
}

function Shell({ route }) {
  const { name } = useAppName()
  const [menuOpen, setMenuOpen] = useState(false)
  const [title, Content] = pages[route] || pages['/ledger']

  useEffect(() => {
    document.title = `${name} — Debt SmartHisab & SMS reminders`
  }, [name, title])

  return (
    <main className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <section className="content">
        <Topbar onMenu={() => setMenuOpen(true)} title={title} />
        <div className="page-content">
          <Content />
        </div>
      </section>

      {menuOpen && (
        <button
          className="sidebar-scrim"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <ScrollToTop />
    </main>
  )
}

export default function LedgerlyShell({ route = '/ledger' }) {
  return (
    <AppNameProvider>
      <Shell route={route} />
    </AppNameProvider>
  )
}
'use client'

import { PageHeader } from '../shared'
import { useAppName } from '../app-name-context'

export default function SettingsPage() {
  const { name, setName } = useAppName()

  return (
    <>
      <PageHeader
        title="Settings"
        subtitle="Manage workspace preferences and notification defaults."
      />

      <section className="settings-grid">
        <article className="entry-card settings-card">
          <div className="section-heading">
            <div>
              <h2>Workspace profile</h2>
              <p>These details appear across your SmartHisab workspace.</p>
            </div>
          </div>

          <div className="settings-fields">
            <label>
              App name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. SmartHisab"
              />
            </label>
            <label>
              Workspace name
              <input defaultValue="Dhaka operations" />
            </label>
            <label>
              Business name
              <input defaultValue="Arif Khan Trading" />
            </label>
            <label>
              Currency
              <select defaultValue="BDT — Bangladeshi Taka">
                <option>BDT — Bangladeshi Taka</option>
              </select>
            </label>
            <label>
              Timezone
              <select defaultValue="Asia/Dhaka">
                <option>Asia/Dhaka</option>
              </select>
            </label>
          </div>

          <div className="form-footer">
            <span className="helper-text">
              The app name updates across the whole site automatically. Settings are local-only
              until your database is connected.
            </span>
            <button className="button primary">Save changes</button>
          </div>
        </article>

        <article className="entry-card settings-card">
          <div className="section-heading">
            <div>
              <h2>SMS reminders</h2>
              <p>Configure how reminder messages should behave.</p>
            </div>
          </div>

          <div className="preference-list">
            <label className="preference">
              <span>
                <strong>Send a copy to administrator</strong>
                <small>Keep a record of every outgoing reminder.</small>
              </span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="preference">
              <span>
                <strong>Include full balance in message</strong>
                <small>Show the outstanding amount in the SMS.</small>
              </span>
              <input type="checkbox" defaultChecked />
            </label>
            <label className="preference">
              <span>
                <strong>Require confirmation before sending</strong>
                <small>Review the message before it leaves your workspace.</small>
              </span>
              <input type="checkbox" />
            </label>
          </div>
        </article>
      </section>
    </>
  )
}

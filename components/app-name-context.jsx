'use client'

import { createContext, useContext, useState } from 'react'

const DEFAULT_NAME = 'SmartHisab'
const STORAGE_KEY = 'smarthisab.app-name'

const AppNameContext = createContext({ name: DEFAULT_NAME, setName: () => {} })

function getStoredName() {
  if (typeof window === 'undefined') return DEFAULT_NAME
  return localStorage.getItem(STORAGE_KEY)?.trim() || DEFAULT_NAME
}

export function AppNameProvider({ children }) {
  const [name, setName] = useState(getStoredName)

  const updateName = (value) => {
    const next = value.trim() || DEFAULT_NAME
    setName(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  return (
    <AppNameContext.Provider value={{ name, setName: updateName }}>
      {children}
    </AppNameContext.Provider>
  )
}

export function useAppName() {
  return useContext(AppNameContext)
}

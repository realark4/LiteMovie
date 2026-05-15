/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from 'react'
import type { ThemeMode } from './useTheme'
import { useTheme } from './useTheme'

type ThemeApi = {
  mode: ThemeMode
  isDark: boolean
  toggle: () => void
  setMode: (mode: ThemeMode | ((m: ThemeMode) => ThemeMode)) => void
}

const ThemeContext = createContext<ThemeApi | null>(null)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useTheme()
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useThemeContext must be used within ThemeProvider')
  return ctx
}


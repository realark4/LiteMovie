import { useEffect } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorage'

export type ThemeMode = 'light' | 'dark'

export function useTheme() {
  const [mode, setMode] = useLocalStorageState<ThemeMode>('vista.theme', 'dark')

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [mode])

  return {
    mode,
    isDark: mode === 'dark',
    toggle: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
    setMode,
  }
}


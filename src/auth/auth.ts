import { useState, useEffect, useMemo } from 'react'
import { api } from '../api'

export type User = {
  id: number
  email: string
  username: string
  first_name: string
  last_name: string
  is_active: boolean
  subscription_end?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('vista.token')
    if (token) {
      api.get('/api/users/me')
        .then(data => {
          setUser(data)
        })
        .catch(() => {
          setUser(null)
          localStorage.removeItem('vista.token')
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }

    const handleAuthError = () => {
      setUser(null)
    }
    window.addEventListener('auth-error', handleAuthError)
    return () => window.removeEventListener('auth-error', handleAuthError)
  }, [])

  return useMemo(() => ({
    user,
    loading,
    setUser,
    logout: () => {
      localStorage.removeItem('vista.token')
      setUser(null)
    }
  }), [user, loading])
}

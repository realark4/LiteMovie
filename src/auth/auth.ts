import { useMemo } from 'react'
import { useLocalStorageState } from '../hooks/useLocalStorage'

export type User = {
  id: string
  name: string
  email: string
  avatar: string
}

type AuthState = { user: User | null }

const demoUser: User = {
  id: 'u1',
  name: 'مریم اشوی',
  email: 'maryam@example.com',
  avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=profile',
}

export function useAuth() {
  const [state, setState] = useLocalStorageState<AuthState>('vista.auth', { user: demoUser })

  return useMemo(() => {
    return {
      user: state.user,
      login: (email: string) => {
        setState({
          user: {
            ...demoUser,
            email: email || demoUser.email,
          },
        })
      },
      logout: () => setState({ user: null }),
    }
  }, [setState, state.user])
}


import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthContext } from '../auth/AuthContext'

export function RequireAuth() {
  const { user } = useAuthContext()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}


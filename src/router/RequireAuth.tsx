import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuthContext } from '../auth/AuthContext'

export function RequireAuth() {
  const { user, loading } = useAuthContext()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-zinc-950">
        <div className="text-white">در حال بررسی هویت...</div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}


import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useAuthContext } from '../auth/AuthContext'
import { useThemeContext } from '../theme/ThemeContext'
import { api } from '../api'

export function LoginPage() {
  const { user, setUser } = useAuthContext()
  const { isDark, toggle } = useThemeContext()
  const navigate = useNavigate()
  const location = useLocation() as { state?: { from?: string } }
  const [email, setEmail] = useState('test@example.com')
  const [password, setPassword] = useState('123456')
  const [error, setError] = useState('')

  if (user) return <Navigate to={location.state?.from ?? '/'} replace />

  return (
    <div className="min-h-dvh bg-gradient-to-b from-white via-white to-lavender-50 text-zinc-900 dark:from-midnight-950 dark:via-midnight-950 dark:to-midnight-900 dark:text-white">
      <div className="mx-auto flex min-h-dvh w-full max-w-[1100px] items-center justify-center px-6 py-10">
        <div className="grid w-full grid-cols-1 overflow-hidden rounded-[36px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight lg:grid-cols-2">
          <div className="relative hidden min-h-[520px] lg:block">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(131,86,255,0.35),transparent_60%),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.18),transparent_55%)] dark:bg-[radial-gradient(circle_at_20%_20%,rgba(131,86,255,0.30),transparent_60%),radial-gradient(circle_at_70%_60%,rgba(255,255,255,0.08),transparent_55%)]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-midnight-950/92 via-midnight-850/45 to-transparent" />
            <div className="relative p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid size-10 place-items-center rounded-2xl bg-white/10 text-white">
                    <Icon name="grid" />
                  </div>
                  <div className="text-sm font-semibold text-white">ویستا</div>
                </div>
                <button
                  type="button"
                  onClick={toggle}
                  className="grid size-11 place-items-center rounded-2xl bg-white/10 text-white hover:bg-white/15"
                  aria-label={isDark ? 'حالت روشن' : 'حالت تاریک'}
                >
                  <Icon name={isDark ? 'sun' : 'moon'} />
                </button>
              </div>

              <h1 className="mt-10 text-3xl font-extrabold leading-tight text-white">
                به دنیای فیلم‌ها خوش آمدی
              </h1>
              <p className="mt-3 max-w-sm text-sm text-white/75">
                وارد شو تا لیست تماشا، پروفایل و پیشنهادهای شخصی‌سازی‌شده رو ببینی.
              </p>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <div className="flex items-center justify-between lg:hidden">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-2xl bg-ink-900 text-white dark:bg-midnight-800">
                  <Icon name="grid" />
                </div>
                <div className="text-sm font-semibold">ویستا</div>
              </div>
              <button
                type="button"
                onClick={toggle}
                className="grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:hover:bg-midnight-700"
              >
                <Icon name={isDark ? 'sun' : 'moon'} />
              </button>
            </div>

            <div className="mt-8 lg:mt-0">
              <div className="text-2xl font-extrabold">ورود</div>
              <div className="mt-2 text-sm text-zinc-500 dark:text-white/60">
                ایمیل و رمز عبور خود را وارد کنید (تستی: test@example.com / 123456)
              </div>
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault()
                const formData = new URLSearchParams()
                formData.append('username', email)
                formData.append('password', password)
                
                try {
                  const res = await api.postForm('/api/auth/login', formData)
                  localStorage.setItem('vista.token', res.access_token)
                  
                  // Fetch user data immediately
                  const userData = await api.get('/api/users/me')
                  setUser(userData)
                  
                  navigate(location.state?.from ?? '/', { replace: true })
                } catch (err: any) {
                  setError(err.message || 'ایمیل یا رمز عبور اشتباه است')
                }
              }}
            >
              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  {error}
                </div>
              )}
              
              <label className="block">
                <span className="text-sm text-zinc-700 dark:text-white/70">ایمیل</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
                  placeholder="name@example.com"
                  type="email"
                  required
                />
              </label>

              <label className="block">
                <span className="text-sm text-zinc-700 dark:text-white/70">رمز عبور</span>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
                  placeholder="******"
                  type="password"
                  required
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:bg-lavender-600 dark:hover:bg-lavender-500 dark:focus:ring-white/10"
              >
                ورود به حساب
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-500 dark:text-white/60">
              حساب کاربری ندارید؟{' '}
              <a href="/register" onClick={(e) => { e.preventDefault(); navigate('/register'); }} className="font-semibold text-lavender-600 hover:text-lavender-500">
                ثبت‌نام کنید
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


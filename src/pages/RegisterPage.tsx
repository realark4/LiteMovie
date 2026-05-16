import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { useAuthContext } from '../auth/AuthContext'
import { useThemeContext } from '../theme/ThemeContext'
import { api } from '../api'

export function RegisterPage() {
  const { user } = useAuthContext()
  const { isDark, toggle } = useThemeContext()
  const navigate = useNavigate()
  
  const [first_name, setFirstName] = useState('')
  const [last_name, setLastName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to="/" replace />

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
                ثبت‌نام در ویستا
              </h1>
              <p className="mt-3 max-w-sm text-sm text-white/75">
                حساب کاربری خود را بسازید تا از تمام امکانات، دانلود نامحدود و لیست تماشای اختصاصی بهره‌مند شوید.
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
              <div className="text-2xl font-extrabold">ایجاد حساب</div>
              <div className="mt-2 text-sm text-zinc-500 dark:text-white/60">
                اطلاعات خود را برای ثبت‌نام وارد کنید.
              </div>
            </div>

            <form
              className="mt-6 space-y-4"
              onSubmit={async (e) => {
                e.preventDefault()
                try {
                  await api.post('/api/auth/register', {
                    first_name,
                    last_name,
                    username,
                    email,
                    password
                  })
                  navigate('/login', { replace: true })
                } catch (err: any) {
                  setError(err.message || 'خطا در ثبت‌نام. شاید این ایمیل قبلاً ثبت شده است.')
                }
              }}
            >
              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  {error}
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm text-zinc-700 dark:text-white/70">نام</span>
                  <input
                    value={first_name}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
                    placeholder="مثال: علی"
                    type="text"
                    required
                  />
                </label>
                <label className="block">
                  <span className="text-sm text-zinc-700 dark:text-white/70">نام خانوادگی</span>
                  <input
                    value={last_name}
                    onChange={(e) => setLastName(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
                    placeholder="مثال: رضایی"
                    type="text"
                    required
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-sm text-zinc-700 dark:text-white/70">نام کاربری</span>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="mt-2 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
                  placeholder="ali_r"
                  type="text"
                  required
                />
              </label>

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
                  placeholder="حداقل ۶ کاراکتر"
                  type="password"
                  required
                />
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:bg-lavender-600 dark:hover:bg-lavender-500 dark:focus:ring-white/10"
              >
                ثبت‌نام
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-zinc-500 dark:text-white/60">
              قبلاً ثبت‌نام کرده‌اید؟{' '}
              <a href="/login" onClick={(e) => { e.preventDefault(); navigate('/login'); }} className="font-semibold text-lavender-600 hover:text-lavender-500">
                وارد شوید
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

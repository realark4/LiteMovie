import { useMemo, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { ThemeToggle } from '../components/ThemeToggle'
import { friends } from '../data/mock'
import { useAuthContext } from '../auth/AuthContext'
import { useThemeContext } from '../theme/ThemeContext'

function PageTitle() {
  const { pathname } = useLocation()
  const title =
    pathname === '/'
      ? 'خانه'
      : pathname.startsWith('/explore')
        ? 'کشف'
        : pathname.startsWith('/movies')
          ? 'فیلم‌ها'
          : pathname.startsWith('/watchlist')
          ? 'لیست تماشا'
          : pathname.startsWith('/profile')
            ? 'پروفایل'
            : pathname.startsWith('/settings')
              ? 'تنظیمات'
              : 'ویستا'
  return <div className="text-sm font-extrabold text-zinc-900 dark:text-white">{title}</div>
}

function Drawer({
  open,
  onClose,
  children,
  side = 'right',
  labelledBy,
}: {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  side?: 'right' | 'left'
  labelledBy: string
}) {
  if (!open) return null

  const panelSide =
    side === 'right'
      ? 'right-4 origin-top-right'
      : 'left-4 origin-top-left'

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="بستن"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className={`absolute top-4 ${panelSide} w-[min(92vw,380px)] rounded-[28px] border border-zinc-200 bg-white/95 p-4 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/55 dark:shadow-midnight`}
      >
        {children}
      </div>
    </div>
  )
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const active =
    'rounded-2xl bg-lavender-50 px-4 py-3 text-zinc-900 dark:bg-white/10 dark:text-white'
  const idle =
    'rounded-2xl px-4 py-3 text-zinc-600 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/10'

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 ${isActive ? active : idle}`

  return (
    <div className="space-y-2 text-sm">
      <NavLink to="/" className={linkClass} onClick={onNavigate}>
        <Icon name="home" />
        خانه
      </NavLink>
      <NavLink to="/explore" className={linkClass} onClick={onNavigate}>
        <Icon name="grid" />
        کشف
      </NavLink>
      <NavLink to="/movies" className={linkClass} onClick={onNavigate}>
        <Icon name="live" />
        فیلم‌ها
      </NavLink>
      <NavLink to="/watchlist" className={linkClass} onClick={onNavigate}>
        <Icon name="heart" />
        لیست تماشا
      </NavLink>
      <NavLink to="/profile" className={linkClass} onClick={onNavigate}>
        <Icon name="users" />
        پروفایل
      </NavLink>
      <NavLink to="/settings" className={linkClass} onClick={onNavigate}>
        <Icon name="settings" />
        تنظیمات
      </NavLink>
    </div>
  )
}

function Sidebar({ className }: { className?: string }) {
  return (
    <aside
      className={`rounded-[28px] border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/55 dark:shadow-midnight ${className ?? ''}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-2xl bg-ink-900 text-white dark:bg-white/10">
            <Icon name="grid" className="size-5" />
          </div>
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">ویستا</div>
        </div>
        <div className="text-xs text-zinc-400">v0.1</div>
      </div>

      <nav className="mt-6">
        <SidebarContent />
      </nav>

      <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-white/10">
        <a className="flex items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/10" href="#">
          <Icon name="chat" />
          تالار گفتگو
        </a>
        <a className="flex items-center gap-3 rounded-2xl px-4 py-3 text-zinc-600 hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/10" href="#">
          <Icon name="calendar" />
          به زودی
        </a>
      </div>
    </aside>
  )
}

function Topbar({ onOpenSidebar, onOpenRightRail }: { onOpenSidebar: () => void; onOpenRightRail: () => void }) {
  const { user, logout } = useAuthContext()
  const { isDark, toggle } = useThemeContext()
  const navigate = useNavigate()

  const displayName = user?.name ?? 'کاربر'
  const avatar = user?.avatar
  const [search, setSearch] = useState('')

  const goSearch = () => {
    const q = search.trim()
    navigate(q ? `/movies?q=${encodeURIComponent(q)}` : '/movies')
  }

  return (
    <header className="sticky top-4 z-10 flex items-center justify-between gap-3 rounded-[28px] border border-zinc-200 bg-white/75 px-4 py-3 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="باز کردن منو"
          className="grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus:ring-white/10 lg:hidden"
          onClick={onOpenSidebar}
        >
          <Icon name="menu" />
        </button>
        <button
          type="button"
          aria-label="دوستان"
          className="grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus:ring-white/10 xl:hidden"
          onClick={onOpenRightRail}
        >
          <Icon name="users" />
        </button>
      </div>

      <div className="hidden lg:block">
        <PageTitle />
      </div>

      <div className="relative hidden w-full max-w-xl lg:block">
        <div className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-zinc-400">
          <Icon name="search" />
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') goSearch()
          }}
          className="w-full rounded-2xl border border-zinc-200 bg-white px-12 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
          placeholder="جستجو در فیلم‌ها..."
          aria-label="جستجو در فیلم‌ها"
        />
      </div>

      <div className="flex items-center gap-2">
        <ThemeToggle isDark={isDark} onToggle={toggle} />

        <button
          type="button"
          aria-label="اعلان‌ها"
          className="hidden lg:grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10 dark:focus:ring-white/10"
        >
          <Icon name="bell" />
        </button>
        <button
          type="button"
          aria-label="پیام‌ها"
          className="hidden lg:grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-100 dark:hover:bg-white/10 dark:focus:ring-white/10"
        >
          <Icon name="message" />
        </button>

        <button
          type="button"
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-3 py-2 text-right hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:focus:ring-white/10"
          aria-label="رفتن به پروفایل"
        >
          {avatar ? (
            <img
              className="size-9 rounded-xl border border-zinc-200 bg-white dark:border-white/10"
              alt="پروفایل"
              src={avatar}
              loading="lazy"
            />
          ) : (
            <div className="size-9 rounded-xl bg-zinc-200 dark:bg-white/10" />
          )}
          <div className="hidden sm:block">
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">{displayName}</div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                logout()
                navigate('/login')
              }}
              className="text-xs text-zinc-500 hover:text-zinc-700 dark:text-white/55 dark:hover:text-white/85"
            >
              خروج
            </button>
          </div>
        </button>
      </div>
    </header>
  )
}

function RightRail({ className }: { className?: string }) {
  const online = useMemo(() => friends, [])
  return (
    <aside className={`flex flex-col items-center gap-4 ${className ?? ''}`}>
      <div className="flex flex-1 flex-col items-center gap-4 rounded-[28px] border border-zinc-200 bg-white/70 py-4 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        {online.map((f) => (
          <button
            key={f.name}
            className="group relative grid size-12 place-items-center rounded-2xl border border-transparent hover:border-lavender-200 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:hover:border-white/15 dark:focus:ring-white/10"
            title={f.name}
            aria-label={f.name}
          >
            <img
              src={f.src}
              alt={f.name}
              loading="lazy"
              className="size-11 rounded-2xl border border-zinc-200 bg-white dark:border-white/10"
            />
            <span className="absolute -left-1 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100" />
          </button>
        ))}
      </div>
    </aside>
  )
}

export function AppShell() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [rightOpen, setRightOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-gradient-to-b from-white via-white to-lavender-50 text-zinc-900 dark:from-midnight-950 dark:via-midnight-950 dark:to-midnight-900 dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_10%_10%,rgba(131,86,255,0.12),transparent_45%),radial-gradient(circle_at_80%_30%,rgba(16,24,39,0.08),transparent_55%)] dark:bg-[radial-gradient(circle_at_15%_10%,rgba(34,211,238,0.10),transparent_52%),radial-gradient(circle_at_80%_25%,rgba(131,86,255,0.14),transparent_55%),radial-gradient(circle_at_40%_90%,rgba(96,165,250,0.08),transparent_55%)]" />
      <div className="mx-auto w-full max-w-[1320px] px-4 py-5 sm:px-6 sm:py-7">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_84px]">
          <Sidebar className="hidden lg:block" />

          <div className="space-y-5">
            <Topbar onOpenSidebar={() => setSidebarOpen(true)} onOpenRightRail={() => setRightOpen(true)} />
            <Outlet />
          </div>

          <RightRail className="hidden xl:flex" />
        </div>
      </div>

      <Drawer open={sidebarOpen} onClose={() => setSidebarOpen(false)} side="left" labelledBy="drawer-menu">
        <div className="flex items-center justify-between">
          <div id="drawer-menu" className="text-sm font-semibold text-zinc-900 dark:text-white">
            منو
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="بستن منو"
            className="grid size-10 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <Icon name="x" />
          </button>
        </div>
        <nav className="mt-4">
          <SidebarContent onNavigate={() => setSidebarOpen(false)} />
        </nav>
      </Drawer>

      <Drawer open={rightOpen} onClose={() => setRightOpen(false)} side="right" labelledBy="drawer-friends">
        <div className="flex items-center justify-between">
          <div id="drawer-friends" className="text-sm font-semibold text-zinc-900 dark:text-white">
            دوستان
          </div>
          <button
            type="button"
            onClick={() => setRightOpen(false)}
            aria-label="بستن"
            className="grid size-10 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
          >
            <Icon name="x" />
          </button>
        </div>
        <div className="mt-4">
          <RightRail />
        </div>
      </Drawer>
    </div>
  )
}


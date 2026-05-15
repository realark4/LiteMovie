import { useThemeContext } from '../theme/ThemeContext'

export function SettingsPage() {
  const { mode, setMode } = useThemeContext()

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">تنظیمات</div>
        <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">
          تنظیمات پایه برای دمو
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">ظاهر</div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">حالت نمایش</div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">در `localStorage` ذخیره می‌شود.</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('light')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                mode === 'light'
                  ? 'bg-zinc-900 text-white dark:bg-white/15'
                  : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
              }`}
            >
              روشن
            </button>
            <button
              type="button"
              onClick={() => setMode('dark')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                mode === 'dark'
                  ? 'bg-zinc-900 text-white dark:bg-white/15'
                  : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10'
              }`}
            >
              تاریک
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}


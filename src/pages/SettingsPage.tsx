import { useThemeContext } from '../theme/ThemeContext'
import { useAuthContext } from '../auth/AuthContext'

export function SettingsPage() {
  const { mode, setMode } = useThemeContext()
  const { user } = useAuthContext()

  return (
    <div className="space-y-5">
      {/* Profile Section */}
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">پروفایل</div>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${user?.username || 'user'}`}
            alt={user ? `${user.first_name} ${user.last_name}` : 'کاربر'}
            className="size-20 rounded-3xl border border-zinc-200 bg-white dark:border-white/10"
            loading="lazy"
          />
          <div>
            <div className="text-lg font-extrabold text-zinc-900 dark:text-white">
              {user ? `${user.first_name} ${user.last_name}` : 'کاربر'}
            </div>
            <div className="mt-1 text-sm text-zinc-500 dark:text-white/60">{user?.email}</div>
          </div>
        </div>
      </section>

      {/* Account Info */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">اطلاعات اشتراک</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-white/70">
            <div className="flex items-center justify-between">
              <span>وضعیت</span>
              {user?.subscription_end && new Date(user.subscription_end) > new Date() ? (
                <span className="font-semibold text-emerald-600">فعال</span>
              ) : (
                <span className="font-semibold text-red-500">غیرفعال</span>
              )}
            </div>
            {user?.subscription_end && (
              <div className="flex items-center justify-between">
                <span>انقضا</span>
                <span className="font-semibold text-zinc-900 dark:text-white">
                  {new Date(user.subscription_end).toLocaleDateString('fa-IR')}
                </span>
              </div>
            )}
            <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-white/10">
              <a href="/subscription" className="text-lavender-600 hover:text-lavender-500 dark:text-lavender-400 font-semibold">
                تمدید یا خرید اشتراک
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">علایق</div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {['اکشن', 'درام', 'معمایی', 'فانتزی', 'علمی‌تخیلی'].map((g) => (
              <span
                key={g}
                className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-zinc-700 dark:border-white/10 dark:bg-midnight-800 dark:text-white/80"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Appearance Settings */}
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">ظاهر</div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">حالت نمایش</div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">در localStorage ذخیره می‌شود.</div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMode('light')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                mode === 'light'
                  ? 'bg-zinc-900 text-white dark:bg-midnight-700'
                  : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:hover:bg-midnight-700'
              }`}
            >
              روشن
            </button>
            <button
              type="button"
              onClick={() => setMode('dark')}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                mode === 'dark'
                  ? 'bg-zinc-900 text-white dark:bg-midnight-700'
                  : 'border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:hover:bg-midnight-700'
              }`}
            >
              تاریک
            </button>
          </div>
        </div>
      </section>

      {/* Demo Notice */}
      <section className="rounded-2xl border border-zinc-200 bg-white/60 p-4 text-xs text-zinc-500 dark:border-white/10 dark:bg-midnight-800 dark:text-white/60">
        نکته: این یک دموی فرانت‌اند است. تنظیمات بیشتر در نسخه‌های آینده اضافه خواهد شد.
      </section>
    </div>
  )
}

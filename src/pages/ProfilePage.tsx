import { useAuthContext } from '../auth/AuthContext'

export function ProfilePage() {
  const { user } = useAuthContext()

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">پروفایل</div>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center">
          <img
            src={user?.avatar}
            alt={user?.name ?? 'کاربر'}
            className="size-20 rounded-3xl border border-zinc-200 bg-white dark:border-white/10"
            loading="lazy"
          />
          <div>
            <div className="text-lg font-extrabold text-zinc-900 dark:text-white">{user?.name}</div>
            <div className="mt-1 text-sm text-zinc-500 dark:text-white/60">{user?.email}</div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">اطلاعات حساب</div>
          <div className="mt-3 space-y-2 text-sm text-zinc-600 dark:text-white/70">
            <div className="flex items-center justify-between">
              <span>پلن</span>
              <span className="font-semibold text-zinc-900 dark:text-white">پریمیوم</span>
            </div>
            <div className="flex items-center justify-between">
              <span>وضعیت</span>
              <span className="font-semibold text-emerald-600">فعال</span>
            </div>
            <div className="flex items-center justify-between">
              <span>تاریخ عضویت</span>
              <span className="font-semibold text-zinc-900 dark:text-white">۱۴۰۵/۰۲/۲۲</span>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">علایق</div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            {['اکشن', 'درام', 'معمایی', 'فانتزی', 'علمی‌تخیلی'].map((g) => (
              <span
                key={g}
                className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-white/80"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}


import { useEffect, useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from '../components/Icon'
import { api } from '../api'
import { useAuthContext } from '../auth/AuthContext'
import { demoComments } from '../data/mock'

export function MovieDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthContext()
  const [movie, setMovie] = useState<any>(null)
  const [downloads, setDownloads] = useState<any[]>([])
  const [similar, setSimilar] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const hasActiveSub = user?.subscription_end && new Date(user.subscription_end) > new Date()

  useEffect(() => {
    setLoading(true)
    Promise.all([
      api.get(`/api/movies/${id}`).catch(() => null),
      api.get('/api/movies').catch(() => []),
    ]).then(([m, allMovies]) => {
      setMovie(m)
      if (m) {
        setSimilar(allMovies.filter((x: any) => x.id !== m.id).slice(0, 8))
        if (hasActiveSub) {
          api.get(`/api/downloads/${m.id}`).then(setDownloads).catch(() => {})
        }
      }
      setLoading(false)
    })
  }, [id, hasActiveSub])

  if (loading) {
    return <div className="text-center py-10">در حال بارگذاری...</div>
  }

  if (!movie) {
    return (
      <div className="rounded-3xl border border-zinc-200 bg-white/70 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-ink-900/40">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">فیلم پیدا نشد</div>
        <Link to="/movies" className="mt-3 inline-flex text-sm text-lavender-600 hover:text-lavender-500">
          برگشت به لیست فیلم‌ها
        </Link>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-5"
    >
      <section className="relative overflow-hidden rounded-[32px] border border-zinc-200 bg-ink-900 text-white shadow-soft dark:border-white/10">
        <img
          src={movie.backdrop}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-900/90 via-ink-900/60 to-transparent" />
        <div className="relative p-6 sm:p-7">
          <Link
            to="/movies"
            className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 text-xs text-white hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/10"
          >
            <Icon name="logout" className="rotate-180" />
            برگشت
          </Link>

          <div className="mt-6 flex flex-col gap-6 sm:flex-row">
            <img
              src={movie.poster}
              alt={movie.title}
              loading="lazy"
              className="h-[220px] w-[330px] max-w-full rounded-3xl border border-white/10 object-cover shadow-soft sm:h-[260px]"
            />

            <div className="max-w-2xl">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{movie.title}</h1>
              <div className="mt-2 text-sm text-white/75">
                {movie.year} • {movie.durationMin} دقیقه • {movie.genres.split(',').join('، ')}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => !user ? navigate('/login') : (!hasActiveSub ? navigate('/subscription') : alert('در حال پخش...'))}
                  className="rounded-2xl bg-lavender-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-lavender-500 focus:outline-none focus:ring-4 focus:ring-white/10"
                >
                  پخش آنلاین
                </button>
                <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm">
                  امتیاز <span className="font-semibold">{movie.rating.toFixed(1)}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-white/80">{movie.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section className="relative rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight overflow-hidden">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white mb-4">لینک‌های دانلود</div>
        
        {hasActiveSub ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {downloads.map((dl, idx) => (
              <a
                key={idx}
                href={dl.signed_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white/60 p-4 hover:bg-zinc-50 dark:border-white/10 dark:bg-midnight-800 dark:hover:bg-midnight-700"
              >
                <div>
                  <div className="font-bold text-zinc-900 dark:text-white">{dl.quality}</div>
                  <div className="text-xs text-zinc-500 dark:text-white/60">{dl.tag}</div>
                </div>
                <div className="grid size-10 place-items-center rounded-xl bg-lavender-100 text-lavender-600 dark:bg-lavender-500/20 dark:text-lavender-400">
                  <Icon name="plus" className="rotate-45" /> {/* Just using an icon placeholder for download */}
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div>
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] dark:bg-midnight-900/40 z-10 grid place-items-center p-6">
              <div className="text-center">
                <div className="inline-flex rounded-full bg-red-100 p-3 text-red-600 dark:bg-red-500/20 dark:text-red-400 mb-3">
                  <Icon name="x" />
                </div>
                {!user ? (
                  <>
                    <div className="text-lg font-bold text-zinc-900 dark:text-white">وارد حساب کاربری شوید</div>
                    <p className="mt-2 mb-4 text-sm text-zinc-600 dark:text-white/70 max-w-sm mx-auto">
                      برای دانلود و تماشای این فیلم، ابتدا وارد حساب کاربری خود شوید یا ثبت‌نام کنید.
                    </p>
                    <button
                      onClick={() => navigate('/login')}
                      className="rounded-2xl bg-lavender-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-lavender-500"
                    >
                      ورود به حساب
                    </button>
                  </>
                ) : (
                  <>
                    <div className="text-lg font-bold text-zinc-900 dark:text-white">اشتراک فعال ندارید</div>
                    <p className="mt-2 mb-4 text-sm text-zinc-600 dark:text-white/70 max-w-sm mx-auto">
                      برای دانلود و تماشای این فیلم با بهترین کیفیت و دوبله اختصاصی، باید اشتراک خود را تمدید کنید.
                    </p>
                    <button
                      onClick={() => navigate('/subscription')}
                      className="rounded-2xl bg-lavender-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-lavender-500"
                    >
                      خرید اشتراک
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {/* Blurred dummy content */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 opacity-30 select-none blur-sm pointer-events-none">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white/60 p-4 dark:border-white/10 dark:bg-midnight-800">
                  <div>
                    <div className="font-bold">1080p BluRay</div>
                    <div className="text-xs">دوبله فارسی</div>
                  </div>
                  <div className="size-10 rounded-xl bg-zinc-200 dark:bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Comments Section */}
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">
            نظرات کاربران ({demoComments.length})
          </div>
          {!user ? (
            <button
              onClick={() => navigate('/login')}
              className="text-xs font-semibold text-lavender-600 hover:text-lavender-500"
            >
              برای ثبت نظر وارد شوید
            </button>
          ) : (
            <button className="text-xs font-semibold text-lavender-600 hover:text-lavender-500">
              ثبت نظر جدید
            </button>
          )}
        </div>

        <div className="mt-4 space-y-4">
          {demoComments.map((comment, idx) => (
            <motion.div
              key={comment.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl border border-zinc-200 bg-white/60 p-4 dark:border-white/10 dark:bg-midnight-800"
            >
              <div className="flex items-start gap-3">
                <img
                  src={comment.avatar}
                  alt={comment.author}
                  loading="lazy"
                  className="size-10 rounded-xl border border-zinc-200 bg-white dark:border-white/10"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                      {comment.author}
                    </div>
                    <div className="text-xs text-zinc-400 dark:text-white/40">{comment.date}</div>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-white/70">
                    {comment.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Similar Movies */}
      {similar.length > 0 && (
        <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">پیشنهادهای مشابه</div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {similar.map((m) => (
              <Link
                key={m.id}
                to={`/movies/${m.id}`}
                className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white/60 shadow-sm backdrop-blur hover:-translate-y-0.5 hover:shadow-soft focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-850/40 dark:shadow-midnight dark:focus:ring-white/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={m.backdrop}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 right-3 text-xs font-semibold text-white">
                    {m.title}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  )
}

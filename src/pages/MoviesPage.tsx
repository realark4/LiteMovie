import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Icon } from '../components/Icon'
import { api } from '../api'

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n))
}

export function MoviesPage() {
  const [params, setParams] = useSearchParams()
  const initialQ = params.get('q') ?? ''
  const [q, setQ] = useState(initialQ)
  const [movies, setMovies] = useState<any[]>([])

  useEffect(() => {
    api.get('/api/movies').then(setMovies).catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    const query = (params.get('q') ?? '').trim().toLowerCase()
    if (!query) return movies
    return movies.filter((m) => m.title.toLowerCase().includes(query))
  }, [params, movies])

  const avgRating = useMemo(() => {
    if (!filtered.length) return 0
    return (
      filtered.reduce((acc, m) => acc + m.rating, 0) / Math.max(1, filtered.length)
    )
  }, [filtered])

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-5"
    >
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-white">فیلم‌ها</div>
            <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">
              {filtered.length} عنوان • میانگین امتیاز {avgRating.toFixed(1)}
            </div>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <div className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-zinc-400">
              <Icon name="search" />
            </div>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onBlur={() => {
                const next = q.trim()
                const nextParams = new URLSearchParams(params)
                if (next) nextParams.set('q', next)
                else nextParams.delete('q')
                setParams(nextParams, { replace: true })
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const next = q.trim()
                  const nextParams = new URLSearchParams(params)
                  if (next) nextParams.set('q', next)
                  else nextParams.delete('q')
                  setParams(nextParams, { replace: true })
                }
              }}
              className="w-full rounded-2xl border border-zinc-200 bg-white px-12 py-3 text-sm outline-none placeholder:text-zinc-400 focus:border-lavender-400 focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-800 dark:text-white dark:placeholder:text-white/40 dark:focus:border-white/20 dark:focus:ring-white/10"
              placeholder="جستجو..."
              aria-label="جستجو"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((m, idx) => (
          <motion.article
            key={m.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="group overflow-hidden rounded-[28px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 dark:shadow-midnight cursor-pointer"
          >
            <Link
              to={`/movies/${m.id}`}
              className="block focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:focus:ring-white/10"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={m.backdrop}
                  alt={m.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.08] group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                <div className="absolute bottom-3 right-3 rounded-full bg-white/10 px-3 py-1 text-xs text-white backdrop-blur">
                  {m.year}
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-white">{m.title}</div>
                    <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">
                      {m.durationMin} دقیقه • {m.genres.split(',').slice(0, 2).join('، ')}
                    </div>
                  </div>
                  <div
                    className="grid size-10 place-items-center rounded-2xl border border-zinc-200 bg-white text-xs font-extrabold text-zinc-800 dark:border-white/10 dark:bg-midnight-800 dark:text-white"
                    aria-label={`امتیاز ${m.rating}`}
                  >
                    {clamp(m.rating, 0, 10).toFixed(1)}
                  </div>
                </div>
                <div className="mt-3 line-clamp-2 text-xs text-zinc-600 dark:text-white/70">
                  {m.description}
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {m.genres.split(',').slice(0, 2).map((g: string) => (
                      <span
                        key={g}
                        className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 dark:border-white/10 dark:bg-midnight-800 dark:text-white/80"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-lavender-600 dark:text-lavender-200">جزئیات</span>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </section>
    </motion.div>
  )
}


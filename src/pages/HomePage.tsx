import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { continues, friends } from '../data/mock'
import { movies } from '../data/movies'
import { Icon } from '../components/Icon'

export function HomePage() {
  const hero = movies[0]

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-5"
    >
      <section className="relative overflow-hidden rounded-[32px] border border-zinc-200 bg-ink-900 text-white shadow-soft dark:border-white/10">
        <img
          src={hero?.backdrop}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-ink-900/92 via-ink-900/55 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(131,86,255,0.25),transparent_55%)]" />
        <div className="relative p-6 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:gap-4">
            <div className="max-w-xl">
              <div className="text-xs text-white/70">۶ نفر از دوستان شما در حال تماشا هستند</div>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex -space-x-2 space-x-reverse">
                  {friends.slice(0, 3).map((f) => (
                    <img
                      key={f.name}
                      src={f.src}
                      alt={f.name}
                      loading="lazy"
                      className="size-7 rounded-full border-2 border-white/70 bg-white/10"
                    />
                  ))}
                </div>
                <span className="text-xs text-white/70">مشاهده‌ی لیست افراد</span>
              </div>

              <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {hero?.title ?? 'فیلم ویژه'}
              </h1>
              <div className="mt-1 text-sm text-white/75">
                {hero ? `${hero.year} • ${hero.durationMin} دقیقه` : '—'}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {hero?.genres?.slice(0, 3).map((g) => (
                  <span key={g} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/85 backdrop-blur">
                    {g}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3">
                <Link
                  to={hero ? `/movies/${hero.id}` : '/movies'}
                  className="rounded-2xl bg-lavender-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-lavender-500 focus:outline-none focus:ring-4 focus:ring-white/10"
                >
                  پخش آنلاین
                </Link>
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-2xl bg-white/10 text-white hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/10"
                  aria-label="افزودن"
                >
                  <Icon name="plus" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="grid size-14 place-items-center rounded-2xl bg-white/10 backdrop-blur">
                <span className="text-sm font-semibold">{hero ? `${Math.round(hero.rating * 10)}٪` : '—'}</span>
              </div>
              <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2 backdrop-blur">
                <img
                  alt="دوست"
                  loading="lazy"
                  className="size-8 rounded-xl border border-white/40"
                  src={friends[0]?.src}
                />
                <div className="text-xs text-white/75">درحال تماشا</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-zinc-900 dark:text-white">ادامه تماشا</div>
          <Link to="/movies" className="text-xs text-zinc-500 hover:text-zinc-700 dark:text-white/60 dark:hover:text-white/80">
            مشاهده همه
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {continues.map((item, idx) => {
            const movie = movies[idx % movies.length]
            return (
              <motion.article 
                key={item.title} 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group relative overflow-hidden rounded-[28px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 dark:shadow-midnight"
              >
                <img
                  src={movie.poster}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-110"
                />
                <div className={`absolute inset-0 ${item.tint}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative p-4 h-full flex flex-col justify-end min-h-[220px]">
                  <div className="absolute top-4 right-4">
                    {item.badge ? (
                      <div className="inline-flex rounded-full bg-lavender-600 px-3 py-1 text-xs font-semibold text-white">
                        {item.badge}
                      </div>
                    ) : null}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="mt-1 text-xs text-white/80">{item.subtitle}</div>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-xs text-white/80">{item.xp ?? '10XP'}</div>
                    <Link
                      to={`/movies/${movie.id}`}
                      className="rounded-xl bg-white/20 px-3 py-2 text-xs text-white hover:bg-white/30 backdrop-blur focus:outline-none focus:ring-4 focus:ring-white/10"
                    >
                      ادامه
                    </Link>
                  </div>
                </div>
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 opacity-0 transition group-hover:opacity-100" />
              </motion.article>
            )
          })}
        </div>
      </section>
    </motion.div>
  )
}


import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { movies } from '../data/movies'

export function ExplorePage() {
  const trending = movies.slice(0, 4)
  const newReleases = movies.slice(2, 6)
  
  const genres = ['اکشن', 'علمی تخیلی', 'درام', 'کمدی', 'ترسناک', 'مستند']

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="space-y-8"
    >
      <section>
        <div className="flex items-center gap-3 mb-4">
          <div className="grid size-10 place-items-center rounded-2xl bg-lavender-100 text-lavender-600 dark:bg-lavender-600/20 dark:text-lavender-400">
            <Icon name="grid" />
          </div>
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white">ژانرها</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {genres.map((g, i) => (
            <motion.button
              key={g}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="px-5 py-3 rounded-2xl font-semibold text-sm border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 dark:text-white hover:border-lavender-400 dark:hover:border-lavender-400/50"
            >
              {g}
            </motion.button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white">ترندهای این هفته</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trending.map((m, idx) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="group overflow-hidden rounded-[28px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 cursor-pointer"
            >
              <Link to={`/movies/${m.id}`} className="block">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={m.poster}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-bold text-lg">{m.title}</h3>
                    <div className="text-xs text-white/80 mt-1">{m.genres.join('، ')}</div>
                  </div>
                  <div className="absolute top-4 right-4 bg-lavender-600 text-white text-xs font-bold px-2 py-1 rounded-xl">
                    #{idx + 1}
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-extrabold text-zinc-900 dark:text-white">تازه‌های اکران</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {newReleases.map((m, idx) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="group overflow-hidden rounded-[28px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 cursor-pointer"
            >
              <Link to={`/movies/${m.id}`} className="block">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={m.backdrop}
                    alt={m.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.08]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                  <div className="absolute bottom-3 right-3 rounded-full bg-white/10 px-3 py-1 text-xs text-white backdrop-blur">
                    جدید
                  </div>
                </div>
                <div className="p-4">
                  <div className="text-sm font-semibold text-zinc-900 dark:text-white">{m.title}</div>
                  <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">
                    {m.year} • {m.durationMin} دقیقه
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </section>
    </motion.div>
  )
}

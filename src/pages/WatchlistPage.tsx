import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'

export function WatchlistPage() {
  const [list, setList] = useState<any[]>([])

  useEffect(() => {
    api.get('/api/movies').then(data => {
      setList(data.slice(0, 6))
    }).catch(() => {})
  }, [])

  return (
    <div className="space-y-5">
      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">لیست تماشا</div>
        <div className="mt-1 text-xs text-zinc-500 dark:text-white/60">
          این یک لیست دمو است.
        </div>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <Link
            key={m.id}
            to={`/movies/${m.id}`}
            className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white/70 shadow-soft backdrop-blur hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-850/40 dark:shadow-midnight dark:focus:ring-white/10"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={m.backdrop}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
              <div className="absolute bottom-3 right-3 text-sm font-semibold text-white">{m.title}</div>
            </div>
            <div className="p-4">
              <div className="text-xs text-zinc-500 dark:text-white/60">
                {m.year} • {m.durationMin} دقیقه
              </div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  )
}


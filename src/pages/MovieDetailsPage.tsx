import { Link, useParams } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { movies } from '../data/movies'

export function MovieDetailsPage() {
  const { id } = useParams()
  const movie = movies.find((m) => m.id === id)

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
    <div className="space-y-5">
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
                {movie.year} • {movie.durationMin} دقیقه • {movie.genres.join('، ')}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  className="rounded-2xl bg-lavender-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-lavender-500 focus:outline-none focus:ring-4 focus:ring-white/10"
                >
                  پخش آنلاین
                </button>
                <button
                  type="button"
                  className="grid size-11 place-items-center rounded-2xl bg-white/10 text-white hover:bg-white/15 focus:outline-none focus:ring-4 focus:ring-white/10"
                  aria-label="افزودن به لیست"
                >
                  <Icon name="plus" />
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

      <section className="rounded-3xl border border-zinc-200 bg-white/70 p-5 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight">
        <div className="text-sm font-semibold text-zinc-900 dark:text-white">پیشنهادهای مشابه</div>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {movies
            .filter((m) => m.id !== movie.id)
            .slice(0, 8)
            .map((m) => (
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
    </div>
  )
}


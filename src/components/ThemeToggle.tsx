import { Icon } from './Icon'

export function ThemeToggle({
  isDark,
  onToggle,
}: {
  isDark: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-label={isDark ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'}
      onClick={onToggle}
      className="grid size-11 place-items-center rounded-2xl border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 focus:outline-none focus:ring-4 focus:ring-lavender-100 dark:border-white/10 dark:bg-midnight-850/55 dark:text-white dark:hover:bg-midnight-800/55 dark:focus:ring-white/10"
    >
      <Icon name={isDark ? 'sun' : 'moon'} />
    </button>
  )
}


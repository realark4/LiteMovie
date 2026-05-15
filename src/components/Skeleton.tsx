import { motion } from 'framer-motion'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <motion.div
      initial={{ opacity: 0.5 }}
      animate={{ opacity: 1 }}
      transition={{
        repeat: Infinity,
        repeatType: 'mirror',
        duration: 1,
        ease: 'easeInOut',
      }}
      className={`bg-zinc-200 dark:bg-white/10 rounded-2xl ${className || ''}`}
    />
  )
}

export function MovieCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[28px] border border-zinc-200 bg-white/70 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/40 p-4">
      <Skeleton className="w-full aspect-[16/10] rounded-xl mb-4" />
      <Skeleton className="w-3/4 h-5 mb-2" />
      <Skeleton className="w-1/2 h-4 mb-4" />
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Skeleton className="w-12 h-6 rounded-full" />
          <Skeleton className="w-12 h-6 rounded-full" />
        </div>
        <Skeleton className="w-8 h-8 rounded-full" />
      </div>
    </div>
  )
}

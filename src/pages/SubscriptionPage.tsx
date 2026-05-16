import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { api } from '../api'
import { useAuthContext } from '../auth/AuthContext'
import { Icon } from '../components/Icon'

type Plan = {
  id: number
  name: string
  days: number
  price_toman: number
}

export function SubscriptionPage() {
  const { user, setUser } = useAuthContext()
  const [plans, setPlans] = useState<Plan[]>([])
  const [loading, setLoading] = useState(true)
  const [buying, setBuying] = useState<number | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/api/subscriptions/plans')
      .then(setPlans)
      .finally(() => setLoading(false))
  }, [])

  const handleBuy = async (planId: number) => {
    setBuying(planId)
    try {
      // Simulate payment gateway delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      await api.post(`/api/subscriptions/buy/${planId}`, {})
      const updatedUser = await api.get('/api/users/me')
      setUser(updatedUser)
      
      // Go back to the previous page or home
      navigate(-1)
    } catch (err) {
      alert('خطا در خرید اشتراک')
    } finally {
      setBuying(null)
    }
  }

  const hasActiveSub = user?.subscription_end && new Date(user.subscription_end) > new Date()

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="text-center py-8">
        <div className="grid size-16 mx-auto place-items-center rounded-3xl bg-lavender-100 text-lavender-600 dark:bg-lavender-500/20 dark:text-lavender-400">
          <Icon name="star" className="size-8" />
        </div>
        <h1 className="mt-6 text-3xl font-extrabold tracking-tight">خرید اشتراک ویژه</h1>
        <p className="mt-4 text-sm text-zinc-500 dark:text-white/60">
          با خرید اشتراک به تمامی فیلم‌ها با بالاترین کیفیت، دوبله فارسی و زیرنویس چسبیده دسترسی پیدا کنید.
        </p>
        
        {hasActiveSub && (
          <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
            <Icon name="check" />
            شما دارای اشتراک فعال تا تاریخ {new Date(user.subscription_end!).toLocaleDateString('fa-IR')} هستید.
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex justify-center"><div className="text-zinc-500">در حال بارگذاری...</div></div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="relative flex flex-col overflow-hidden rounded-[32px] border border-zinc-200 bg-white/70 p-6 shadow-soft backdrop-blur dark:border-white/10 dark:bg-midnight-850/45 dark:shadow-midnight"
            >
              <div className="text-xl font-bold text-zinc-900 dark:text-white">{plan.name}</div>
              <div className="mt-4 text-3xl font-extrabold text-lavender-600 dark:text-lavender-400">
                {plan.price_toman.toLocaleString('fa-IR')} <span className="text-sm font-normal text-zinc-500 dark:text-white/60">تومان</span>
              </div>
              
              <ul className="mt-8 space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm text-zinc-600 dark:text-white/70">
                  <Icon name="check" className="text-emerald-500" /> دسترسی به آرشیو کامل
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600 dark:text-white/70">
                  <Icon name="check" className="text-emerald-500" /> دانلود با کیفیت 1080p BluRay
                </li>
                <li className="flex items-center gap-3 text-sm text-zinc-600 dark:text-white/70">
                  <Icon name="check" className="text-emerald-500" /> تماشای آنلاین بدون تبلیغات
                </li>
              </ul>

              <button
                type="button"
                onClick={() => handleBuy(plan.id)}
                disabled={buying === plan.id}
                className="mt-8 w-full rounded-2xl bg-zinc-900 px-4 py-3.5 text-sm font-semibold text-white hover:bg-zinc-800 disabled:opacity-50 dark:bg-lavender-600 dark:hover:bg-lavender-500"
              >
                {buying === plan.id ? 'در حال انتقال به درگاه...' : 'خرید و فعال‌سازی'}
              </button>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

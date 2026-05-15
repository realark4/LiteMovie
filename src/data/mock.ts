export type Friend = { name: string; src: string }
export type ContinueItem = {
  title: string
  subtitle: string
  badge?: string
  tint: string
  xp?: string
}

export const friends: Friend[] = [
  { name: 'مریم', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=maryam' },
  { name: 'امیر', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=amir' },
  { name: 'سارا', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=sara' },
  { name: 'محمد', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=mohammad' },
  { name: 'ندا', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=neda' },
  { name: 'آرش', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=arash' },
  { name: 'زهرا', src: 'https://api.dicebear.com/9.x/lorelei/svg?seed=zahra' },
]

export const continues: ContinueItem[] = [
  { title: 'جسید', subtitle: 'روایت سریال', tint: 'bg-amber-950/40', xp: '10XP' },
  { title: 'پلن روز ۱۴۰۳', subtitle: 'پلی‌لیست‌های منتخب', tint: 'bg-violet-950/40', xp: '10XP' },
  { title: 'شرکت سیواس', subtitle: 'فیلم‌های برتر', tint: 'bg-emerald-950/40', xp: '40XP' },
  { title: 'ویچر', subtitle: '۳ فصل', badge: 'پخش آنلاین', tint: 'bg-sky-950/40', xp: '10XP' },
]


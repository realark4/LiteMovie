export type ContinueItem = {
  title: string
  subtitle: string
  badge?: string
  tint: string
  xp?: string
}

export type Comment = {
  id: string
  author: string
  avatar: string
  text: string
  date: string
  rating?: number
}

export const continues: ContinueItem[] = [
  { title: 'جسید', subtitle: 'روایت سریال', tint: 'bg-amber-950/40', xp: '10XP' },
  { title: 'پلن روز ۱۴۰۳', subtitle: 'پلی‌لیست‌های منتخب', tint: 'bg-violet-950/40', xp: '10XP' },
  { title: 'شرکت سیواس', subtitle: 'فیلم‌های برتر', tint: 'bg-emerald-950/40', xp: '40XP' },
  { title: 'ویچر', subtitle: '۳ فصل', badge: 'پخش آنلاین', tint: 'bg-sky-950/40', xp: '10XP' },
]

export const demoComments: Comment[] = [
  {
    id: 'c1',
    author: 'سارا محمدی',
    avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=sara',
    text: 'فیلم خیلی خوبی بود، بازی بازیگرا عالی بود مخصوصاً صحنه‌های آخرش.',
    date: '۱۴۰۵/۰۲/۲۰',
    rating: 8,
  },
  {
    id: 'c2',
    author: 'امیر حسینی',
    avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=amir',
    text: 'فیلمنامه قوی بود ولی ریتمش یکم کند بود. در کل ارزش دیدن داره.',
    date: '۱۴۰۵/۰۲/۱۸',
    rating: 7,
  },
  {
    id: 'c3',
    author: 'زهرا کریمی',
    avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=zahra',
    text: 'یکی از بهترین فیلم‌هایی بود که امسال دیدم. موسیقیش هم خیلی خوب بود 🎬',
    date: '۱۴۰۵/۰۲/۱۵',
    rating: 9,
  },
  {
    id: 'c4',
    author: 'محمد رضایی',
    avatar: 'https://api.dicebear.com/9.x/lorelei/svg?seed=mohammad',
    text: 'فیلم خوبیه ولی به نظرم اگه نیم‌ساعت کوتاه‌تر بود بهتر می‌شد.',
    date: '۱۴۰۵/۰۲/۱۰',
  },
]

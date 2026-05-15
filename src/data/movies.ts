export type Movie = {
  id: string
  title: string
  year: number
  durationMin: number
  rating: number
  genres: string[]
  poster: string
  backdrop: string
  description: string
}

const poster = (name: string) => `/posters/${encodeURIComponent(name)}`

export const movies: Movie[] = [
  {
    id: 'm1',
    title: 'مسافر شب',
    year: 2024,
    durationMin: 124,
    rating: 7.8,
    genres: ['اکشن', 'درام'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (1).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (10).jpg'),
    description:
      'یک داستان پرتعلیق درباره‌ی انتخاب‌های سخت، رفاقت‌های قدیمی و مسیری که در تاریکی روشن می‌شود.',
  },
  {
    id: 'm2',
    title: 'سکوت شهر',
    year: 2023,
    durationMin: 109,
    rating: 7.4,
    genres: ['معمایی', 'جنایی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (11).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (12).jpg'),
    description:
      'وقتی شواهد با هم جور درنمی‌آیند، یک کارآگاه باید از دل سکوت شهر حقیقت را بیرون بکشد.',
  },
  {
    id: 'm3',
    title: 'طلوع دوباره',
    year: 2022,
    durationMin: 132,
    rating: 8.1,
    genres: ['ماجراجویی', 'فانتزی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (13).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (14).jpg'),
    description:
      'قهرمانی که همه چیز را از دست داده، فرصتی برای شروعی تازه پیدا می‌کند—اما با بهایی سنگین.',
  },
  {
    id: 'm4',
    title: 'لبه‌ی فردا',
    year: 2021,
    durationMin: 98,
    rating: 7.2,
    genres: ['علمی‌تخیلی', 'هیجان‌انگیز'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (15).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (16).jpg'),
    description:
      'در دنیایی نزدیک به فروپاشی، یک تصمیم کوچک می‌تواند آینده‌ی همه را تغییر دهد.',
  },
  {
    id: 'm5',
    title: 'یادداشت‌های زمستان',
    year: 2020,
    durationMin: 116,
    rating: 7.9,
    genres: ['عاشقانه', 'درام'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (17).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (18).jpg'),
    description:
      'نامه‌هایی که هرگز فرستاده نشدند، رازهایی را فاش می‌کنند که زندگی دو نفر را برای همیشه عوض می‌کند.',
  },
  {
    id: 'm6',
    title: 'پشت پرده',
    year: 2019,
    durationMin: 105,
    rating: 7.1,
    genres: ['تریلر', 'معمایی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (19).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (20).jpg'),
    description:
      'وقتی نمایش تمام می‌شود، تازه حقیقت شروع می‌شود. هر کس چیزی برای پنهان کردن دارد.',
  },
  {
    id: 'm7',
    title: 'آخرین ایستگاه',
    year: 2018,
    durationMin: 112,
    rating: 7.6,
    genres: ['اکشن', 'جنایی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (21).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (22).jpg'),
    description:
      'یک تعقیب‌وگریز نفس‌گیر در شهری که هیچ‌کس به هیچ‌کس اعتماد ندارد.',
  },
  {
    id: 'm8',
    title: 'خانه‌ی بی‌صدا',
    year: 2017,
    durationMin: 101,
    rating: 6.9,
    genres: ['ترسناک', 'معمایی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (23).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (24).jpg'),
    description:
      'خانه‌ای قدیمی، صدایی که شنیده نمی‌شود و رازهایی که نمی‌خواهند فاش شوند.',
  },
  {
    id: 'm9',
    title: 'باد شمالی',
    year: 2016,
    durationMin: 128,
    rating: 8.0,
    genres: ['درام', 'زندگی‌نامه'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (25).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (26).jpg'),
    description:
      'روایت یک زندگی پر فراز و نشیب؛ وقتی باد شمالی می‌وزد، همه چیز تغییر می‌کند.',
  },
  {
    id: 'm10',
    title: 'ساعت صفر',
    year: 2015,
    durationMin: 94,
    rating: 7.0,
    genres: ['هیجان‌انگیز', 'اکشن'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (27).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (28).jpg'),
    description:
      'وقتی زمان کم است، باید انتخاب کنی: نجات یک نفر یا نجات همه؟',
  },
  {
    id: 'm11',
    title: 'برفِ آخر',
    year: 2014,
    durationMin: 118,
    rating: 7.3,
    genres: ['درام', 'معمایی'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (29).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (30).jpg'),
    description:
      'یک پرونده‌ی قدیمی با اولین برف سال دوباره زنده می‌شود و همه را درگیر می‌کند.',
  },
  {
    id: 'm12',
    title: 'نقطه‌ی کور',
    year: 2013,
    durationMin: 103,
    rating: 6.8,
    genres: ['جنایی', 'تریلر'],
    poster: poster('Movies Wallpaper Collection_YasDL.com (31).jpg'),
    backdrop: poster('Movies Wallpaper Collection_YasDL.com (32).jpg'),
    description:
      'وقتی همه‌چیز واضح به‌نظر می‌رسد، نقطه‌ی کور همان‌جایی‌ست که حقیقت پنهان شده.',
  },
]


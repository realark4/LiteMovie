<div dir="rtl" align="right">

<p align="center">
  <img src="public/favicon.svg" alt="لوگوی لایت‌مووی" width="80" height="80" />
</p>

<h1 align="center">🎬 لایت‌مووی — ویستا</h1>

<p align="center">
  <strong>یک تجربه‌ی مدرن و شیک برای مرور فیلم‌ها</strong><br/>
  React · TypeScript · FastAPI · Tailwind CSS · Framer Motion
</p>

<p align="center">
  <img src="https://img.shields.io/badge/react-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/fastapi-0.110+-009688?logo=fastapi&logoColor=white" alt="FastAPI" />
  <img src="https://img.shields.io/badge/typescript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/tailwindcss-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
</p>

<p align="center">
  <a href="README.md">🌐 English Documentation</a>
</p>

---

## 📖 درباره‌ی پروژه

**لایت‌مووی** یه پلتفرم کامل و حرفه‌ای برای مرور فیلم و سریاله. طراحی پریمیوم با حالت تاریک OLED، انیمیشن‌های نرم و پشتیبانی کامل از راست‌به‌چپ (RTL) برای زبان فارسی.

این پروژه از یه دمو فرانت‌اند به یک **اپلیکیشن فول‌استک** تبدیل شده — با بک‌اند **FastAPI** و دیتابیس **SQLite**، احراز هویت واقعی JWT و لینک‌های دانلود امن.

---

## ✨ امکانات

| ویژگی | توضیح |
| --- | --- |
| 🌙 **حالت تاریک / روشن** | دارک‌مود مشکی OLED با لهجه‌ی بنفش لوندر؛ لایت‌مود تمیز. ذخیره در مرورگر. |
| 🎬 **کاتالوگ فیلم** | ۱۲ فیلم دمو با پوستر، بک‌دراپ، امتیاز، ژانر و توضیحات فارسی. |
| 🔍 **جستجوی زنده** | فیلتر لحظه‌ای روی اسم فیلم‌ها با هماهنگ‌سازی URL. |
| 🧭 **مسیریابی چندصفحه‌ای** | خانه، کشف، فیلم‌ها، جزئیات فیلم، پروفایل و تنظیمات — همه SPA. |
| 🔐 **احراز هویت JWT** | ثبت‌نام و ورود واقعی با محافظت کامل روت‌های API و UI. |
| 🎨 **لایه‌بندی واکنش‌گرا** | سایدبار، تاپ‌بار و ریل سمت چپ با هر سایز صفحه وفق پیدا می‌کنن. |
| ⚡ **انیمیشن‌های نرم** | ترنزیشن بین صفحات، هاور روی کارت‌ها و نمایش تدریجی با Framer Motion. |
| 🪟 **گلاسمورفیسم** | بلور پس‌زمینه، پنل‌های نیمه‌شفاف و گرادیان‌های لایه‌ای. |
| 📱 **اول موبایل** | از ۳۲۰ پیکسل تا نمایشگرهای ۴K عالی کار می‌کنه. |
| 🇮🇷 **فارسی RTL** | لایه‌بندی راست‌به‌چپ بومی با فونت وزیرمتن. |

---

## 🚀 شروع سریع

### پیش‌نیازها

- **Node.js** نسخه ۱۸ به بالا &nbsp;/&nbsp; **npm** نسخه ۹ به بالا
- **Python** نسخه ۳.۱۰ به بالا

</div>

### ۱ · کلون کردن ریپو

```bash
git clone https://github.com/realark4/LiteMovie.git
cd LiteMovie
```

### ۲ · راه‌اندازی بک‌اند

```bash
cd backend
python -m venv venv

# ویندوز
venv\Scripts\activate

# لینوکس / مک
source venv/bin/activate

pip install -r requirements.txt
python init_db.py            # پر کردن دیتابیس اولیه
uvicorn main:app --reload --port 8000
```

> بک‌اند روی آدرس **http://localhost:8000** بالا میاد

### ۳ · راه‌اندازی فرانت‌اند (ترمینال جدید)

```bash
cd ..          # برگشت به ریشه پروژه
npm install
npm run dev
```

> فرانت‌اند روی آدرس **http://localhost:5173** بالا میاد

### ۴ · بیلد نهایی

```bash
npm run build
npm run preview     # پیش‌نمایش بیلد
```

---

<div dir="rtl" align="right">

## 🗂 ساختار پروژه

</div>

```
LiteMovie/
├── backend/
│   ├── api/                  # روت‌های FastAPI (auth, movies, …)
│   ├── models/               # مدل‌های دیتابیس SQLite
│   ├── services/             # منطق برنامه و لینک‌های دانلود
│   ├── main.py               # نقطه ورود بک‌اند
│   ├── database.py           # اتصال به دیتابیس
│   └── init_db.py            # اسکریپت پر کردن دیتابیس
├── public/
│   ├── favicon.svg           # آیکون اپ
│   └── posters/              # پوسترهای فیلم‌ها
├── src/
│   ├── auth/                 # مدیریت نشست و احراز هویت
│   ├── components/           # کامپوننت‌های مشترک
│   ├── hooks/                # هوک‌های سفارشی React
│   ├── layout/               # AppShell و ناوبری
│   ├── pages/                # صفحات اپ
│   ├── router/               # محافظ مسیرها (RequireAuth)
│   ├── theme/                # سیستم تم (دارک / لایت)
│   ├── App.tsx               # تعریف مسیرها
│   ├── main.tsx              # نقطه ورود فرانت‌اند
│   └── index.css             # استایل‌های عمومی + Tailwind
├── tailwind.config.ts        # تنظیمات Tailwind
├── vite.config.ts            # تنظیمات Vite
├── package.json              # وابستگی‌های فرانت‌اند
└── requirements.txt          # وابستگی‌های بک‌اند
```

<div dir="rtl" align="right">

---

## 🔑 احراز هویت

اپلیکیشن از **ثبت‌نام و ورود واقعی** پشتیبانی می‌کنه. توکن‌های JWT به‌صورت امن ذخیره می‌شن و برای دسترسی به بخش‌های محافظت‌شده (مثل دانلود فیلم و پروفایل) استفاده می‌شن. با اسکریپت `init_db.py` دیتابیس با چند کاربر نمونه پر می‌شه.

---

## 🎨 سیستم طراحی

### پالت رنگی

| توکن | هگز | کاربرد |
| --- | --- | --- |
| `midnight-950` | `#000000` | مشکی خالص OLED |
| `midnight-900` | `#050505` | سطح تاریک اصلی |
| `ink-900` | `#101827` | پس‌زمینه کارت‌ها |
| `neon-violet` | `#8356FF` | رنگ اصلی برند |
| `neon-cyan` | `#22D3EE` | لهجه‌ی ثانویه |
| `neon-rose` | `#F43F5E` | رنگ خطر / سینمایی |

### تایپوگرافی

| فونت | نقش |
| --- | --- |
| [وزیرمتن](https://github.com/rastikerdar/vazirmatn) | اصلی — فارسی / عربی |
| system-ui, Segoe UI, Roboto | فال‌بک |

---

## 🛠 تکنولوژی‌ها

| لایه | تکنولوژی | نسخه |
| --- | --- | --- |
| **بک‌اند** | FastAPI | ۰.۱۱۰+ |
| **دیتابیس** | SQLite + SQLAlchemy | — |
| **کتابخونه UI** | React | ۱۹ |
| **زبان** | TypeScript / Python | ۶ / ۳.۱۰+ |
| **باندلر** | Vite | ۸ |
| **استایل** | Tailwind CSS | ۴ |
| **انیمیشن** | Framer Motion | ۱۲ |
| **مسیریابی** | React Router | ۷ |

---

## 📜 دستورات

| دستور | توضیح |
| --- | --- |
| `npm run dev` | اجرای سرور توسعه با HMR |
| `npm run build` | تایپ‌چک و بیلد پروداکشن |
| `npm run preview` | پیش‌نمایش بیلد نهایی |
| `npm run lint` | اجرای ESLint |

---

## 🗺 نقشه‌ی راه

- [x] اتصال به API بک‌اند (FastAPI)
- [x] احراز هویت واقعی (JWT)
- [ ] پلیر ویدیو با پشتیبانی استریم
- [ ] نقد و امتیازدهی کاربران
- [ ] پشتیبانی چندزبانه (فارسی / انگلیسی)
- [ ] پشتیبانی PWA و حالت آفلاین
- [ ] دیپلوی روی Render / Vercel

---

## 🤝 مشارکت

خوشحال می‌شیم اگه بخوای مشارکت کنی!

1. ریپو رو **فورک** کن
2. یه branch جدید بساز — `git checkout -b feature/amazing-feature`
3. تغییراتت رو کامیت کن — `git commit -m 'Add amazing feature'`
4. پوش کن — `git push origin feature/amazing-feature`
5. یه **Pull Request** باز کن

---

## 📄 لایسنس

این پروژه تحت لایسنس **MIT** منتشر شده — فایل [LICENSE](LICENSE) رو ببین.

---

## 📌 تشکر از

- تصاویر پوستر فیلم‌ها از مجموعه والپیپرهای [YasDL.com](https://yasdl.com)
- آواتارها توسط [DiceBear](https://dicebear.com)
- فونت فارسی [وزیرمتن](https://github.com/rastikerdar/vazirmatn) ساخته‌ی صابر رستی‌کردار

---

<p align="center">
  ساخته‌شده با 💜 توسط <a href="https://github.com/realark4">realark4</a>
</p>

</div>

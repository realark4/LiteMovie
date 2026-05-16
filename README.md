<p align="center">
  <img src="public/favicon.svg" alt="LiteMovie Logo" width="80" height="80" />
</p>

<h1 align="center">LiteMovie — ویستا</h1>

<p align="center">
  <strong>A modern, Persian-first movie browsing experience</strong><br/>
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
  <a href="README_FA.md">🇮🇷 مستندات فارسی</a>
</p>

---

## 📖 About

**LiteMovie** is a sleek, fully responsive movie browsing platform featuring a premium design language with OLED-optimized dark mode, glassmorphism effects, fluid animations, and full RTL support for Persian.

Originally a front-end demo, it has evolved into a **full-stack application** powered by a FastAPI backend with SQLite, offering real JWT authentication, secure download links, and protected routes.

---

## ✨ Features

| Feature | Description |
| --- | --- |
| 🌙 **Dark / Light Theme** | OLED-black dark mode with lavender accents; clean light mode. Persisted in `localStorage`. |
| 🎬 **Movie Catalog** | 12 demo movies with poster art, backdrops, ratings, genres, and descriptions. |
| 🔍 **Live Search** | Real-time filtering across movie titles with URL query sync. |
| 🧭 **Multi-Page Routing** | Home, Explore, Movies, Movie Details, Profile, Settings — all SPA routes. |
| 🔐 **JWT Authentication** | Real registration & login with protected API routes and UI route guards. |
| 🎨 **Responsive Layout** | Sidebar, top bar, and right rail adapt from mobile to ultrawide. Drawer nav on small screens. |
| ⚡ **Smooth Animations** | Page transitions, card hovers, and staggered reveals via Framer Motion. |
| 🪟 **Glassmorphism UI** | Backdrop blur, translucent panels, and layered gradients throughout. |
| 📱 **Mobile-First** | Touch-friendly, responsive from 320 px to 4K displays. |
| 🇮🇷 **Persian RTL** | Native right-to-left layout with Vazirmatn font for beautiful Persian typography. |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18 &nbsp;/&nbsp; **npm** ≥ 9 (or pnpm / yarn)
- **Python** ≥ 3.10

### 1 · Clone

```bash
git clone https://github.com/realark4/LiteMovie.git
cd LiteMovie
```

### 2 · Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt
python init_db.py            # Seed the database
uvicorn main:app --reload --port 8000
```

> The API will be available at **http://localhost:8000**

### 3 · Frontend (new terminal)

```bash
cd ..          # back to project root
npm install
npm run dev
```

> The app will be available at **http://localhost:5173**

### 4 · Production Build

```bash
npm run build
npm run preview     # preview locally
```

---

## 🗂 Project Structure

```
LiteMovie/
├── backend/
│   ├── api/                 # FastAPI routers (auth, movies, users)
│   ├── models/              # SQLAlchemy / SQLite models
│   ├── services/            # Business logic & secure download links
│   ├── main.py              # FastAPI entry point
│   ├── database.py          # DB connection & session
│   └── init_db.py           # Database seeder script
├── public/
│   ├── favicon.svg          # App icon
│   └── posters/             # Movie poster & backdrop images
├── src/
│   ├── auth/                # Auth hook & session management
│   ├── components/          # Shared components (Icon, Skeleton, …)
│   ├── hooks/               # Custom React hooks
│   ├── layout/              # AppShell & navigation
│   ├── pages/               # Route pages
│   ├── router/              # Protected route wrappers
│   ├── theme/               # Theme context provider
│   ├── App.tsx              # Route definitions
│   ├── main.tsx             # React entry point
│   └── index.css            # Global styles + Tailwind
├── index.html               # HTML shell
├── tailwind.config.ts       # Custom tokens & dark mode
├── vite.config.ts           # Vite configuration
├── package.json             # Frontend dependencies
├── requirements.txt         # Python backend dependencies
└── README.md
```

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
| --- | --- | --- |
| `midnight-950` | `#000000` | OLED pure-black background |
| `midnight-900` | `#050505` | Primary dark surface |
| `ink-900` | `#101827` | Card backgrounds |
| `neon-violet` | `#8356FF` | Primary brand accent |
| `neon-cyan` | `#22D3EE` | Secondary accent |
| `neon-rose` | `#F43F5E` | Danger / cinematic accent |

### Typography

| Font | Role |
| --- | --- |
| [Vazirmatn](https://github.com/rastikerdar/vazirmatn) | Primary — Persian / Arabic |
| system-ui, Segoe UI, Roboto | Fallback stack |

### Shadows

- `shadow-soft` — Subtle card elevation
- `shadow-midnight` — Deep dark-mode panels

---

## 🔑 Authentication

The app supports real **registration & login**. JWT tokens are stored securely and used for protected endpoints (downloads, profile, etc.). Run `python init_db.py` to seed the database with sample users.

---

## 🛠 Tech Stack

| Layer | Technology | Version |
| --- | --- | --- |
| **Backend** | FastAPI | 0.110+ |
| **Database** | SQLite + SQLAlchemy | — |
| **UI Library** | React | 19.x |
| **Language** | TypeScript / Python | 6.x / 3.10+ |
| **Bundler** | Vite | 8.x |
| **Styling** | Tailwind CSS | 4.x |
| **Animation** | Framer Motion | 12.x |
| **Routing** | React Router | 7.x |
| **Font** | Vazirmatn | 5.x |

---

## 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Type-check & build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint across the codebase |

---

## 🗺 Roadmap

- [x] Backend API integration (FastAPI)
- [x] Real authentication (JWT)
- [ ] Video player with streaming support
- [ ] User reviews & ratings
- [ ] Multilingual support (EN / FA)
- [ ] PWA support & offline mode
- [ ] Deployment to Vercel / Render

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch — `git checkout -b feature/amazing-feature`
3. Commit your changes — `git commit -m 'Add amazing feature'`
4. Push to the branch — `git push origin feature/amazing-feature`
5. Open a **Pull Request**

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 📌 Acknowledgments

- Movie posters from [YasDL.com](https://yasdl.com) wallpaper collection
- Avatars by [DiceBear](https://dicebear.com)
- Persian font [Vazirmatn](https://github.com/rastikerdar/vazirmatn) by Saber Rastikerdar

---

<p align="center">
  Made with 💜 by <a href="https://github.com/realark4">realark4</a>
</p>

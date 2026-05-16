<p align="center">
  <img src="public/favicon.svg" alt="LiteMovie Logo" width="64" height="64" />
</p>

<h1 align="center">LiteMovie — ویستا</h1>

<p align="center">
  <strong>A modern, Persian-first movie browsing experience</strong><br/>
  Built with React · TypeScript · Vite · Tailwind CSS · Framer Motion
</p>

<p align="center">
  <img src="https://img.shields.io/badge/react-19-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/typescript-6-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/vite-8-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/tailwindcss-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
  <img src="https://img.shields.io/badge/version-1.0.0-8356FF" alt="Version" />
</p>

---

## 📖 About

**LiteMovie** (ویستا) is a sleek, fully responsive movie browsing platform. It features a premium design language with OLED-optimized dark mode, glassmorphism effects, fluid animations, and full RTL (Right-to-Left) support for Persian language. Originally a front-end demo, it is now powered by a **FastAPI backend** with a **SQLite** database, offering real authentication, secure download links, and protected routes.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌙 **Dark / Light Theme** | OLED-black dark mode with lavender accents; clean light mode. Persisted in `localStorage`. |
| 🎬 **Movie Catalog** | 12 demo movies with poster art, backdrops, ratings, genres, and descriptions. |
| 🔍 **Live Search** | Real-time search filtering across movie titles with URL query sync. |
| 🧭 **Multi-Page Routing** | Home, Explore, Movies, Movie Details, Watchlist, Profile, Settings — all SPA routes. |
| 🔐 **Real Authentication** | JWT-based authentication with protected API routes and UI route guards. |
| 🎨 **Responsive Layout** | Sidebar, top bar, and right rail adapt from mobile to ultrawide. Drawer navigation on small screens. |
| ⚡ **Smooth Animations** | Page transitions, card hover effects, and staggered reveals powered by Framer Motion. |
| 🪟 **Glassmorphism UI** | Backdrop blur, translucent panels, and layered gradients throughout. |
| 📱 **Mobile-First** | Touch-friendly, responsive from 320px to 4K displays. |
| 🇮🇷 **Persian RTL** | Native RTL layout with Vazirmatn font for beautiful Persian typography. |

---

## 🗂 Project Structure

LiteMovie/
├── backend/
│   ├── api/                 # FastAPI routers (auth, movies, users)
│   ├── models/              # SQLite database models
│   ├── services/            # Business logic and secure download links
│   ├── main.py              # FastAPI application entry point
│   ├── database.py          # SQLite database connection
│   └── init_db.py           # Database seeder script
├── public/
│   ├── favicon.svg          # App icon (lightning bolt)
│   └── posters/             # Movie poster & backdrop images
├── src/
│   ├── auth/                # Auth hook & session management
│   ├── components/          # Common components (Icon, Skeleton)
│   ├── data/                # Mock static data (where applicable)
│   ├── hooks/               # Custom hooks
│   ├── layout/              # Main layout shell
│   ├── pages/               # React pages
│   ├── router/              # Protected route wrappers
│   ├── theme/               # Theme context provider
│   ├── App.tsx              # Route definitions
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles + Tailwind imports
├── index.html               # HTML shell
├── tailwind.config.ts       # Custom colors, shadows & dark mode
├── vite.config.ts           # Vite configuration
├── package.json             # Frontend dependencies
├── requirements.txt         # Python backend dependencies
└── README.md                # You are here
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or pnpm / yarn)
- **Python** ≥ 3.10

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/realark4/LiteMovie.git
cd LiteMovie

# 2. Setup the backend
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Linux/Mac: source venv/bin/activate
pip install -r requirements.txt
python init_db.py
uvicorn main:app --reload --port 8000
# The backend will run on http://localhost:8000

# 3. Setup the frontend (in a new terminal)
cd ..
npm install
npm run dev
# The frontend will run on http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview   # Preview the production build locally
```

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| `midnight-950` | `#000000` | OLED pure black background |
| `midnight-900` | `#050505` | Primary dark surface |
| `ink-900` | `#101827` | Card backgrounds |
| `neon-violet` | `#8356FF` | Primary brand accent |
| `neon-cyan` | `#22D3EE` | Secondary accent |
| `neon-rose` | `#F43F5E` | Danger / cinematic accent |
| `lavender-600` | `#8356FF` | Buttons & interactive elements |

### Typography

- **Primary:** [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — Beautiful Persian/Arabic typeface
- **Fallback:** system-ui, Segoe UI, Roboto, Arial

### Shadows

- `shadow-soft` — Subtle elevation for cards
- `shadow-midnight` — Deep shadow for dark mode panels

---

## 🔑 Authentication

The application supports real user registration and login. You can create a new account or use any accounts generated by the `init_db.py` script. JWT tokens are securely stored and used for accessing protected API endpoints (like fetching movie downloads, watching content, and viewing user profile).

---

## 🛠 Tech Stack

| Layer | Technology | Version |
|---|---|---|
| **Backend** | FastAPI | 0.110+ |
| **Database** | SQLite + SQLAlchemy | - |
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
|---|---|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Type-check and build for production |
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

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 📌 Acknowledgments

- Movie poster images from [YasDL.com](https://yasdl.com) wallpaper collection
- Avatar generation by [DiceBear](https://dicebear.com)
- Persian font [Vazirmatn](https://github.com/rastikerdar/vazirmatn) by Saber Rastikerdar

---

<p align="center">
  Made with 💜 by <a href="https://github.com/realark4">realark4</a>
</p>

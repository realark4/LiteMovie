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

**LiteMovie** (ویستا) is a sleek, fully responsive movie browsing UI demo. It showcases a premium design language with OLED-optimized dark mode, glassmorphism effects, fluid animations, and full RTL (Right-to-Left) support for Persian language.

> **Note:** This is a front-end demo. There is no real backend or database — all data is client-side mock data stored in TypeScript modules.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌙 **Dark / Light Theme** | OLED-black dark mode with lavender accents; clean light mode. Persisted in `localStorage`. |
| 🎬 **Movie Catalog** | 12 demo movies with poster art, backdrops, ratings, genres, and descriptions. |
| 🔍 **Live Search** | Real-time search filtering across movie titles with URL query sync. |
| 🧭 **Multi-Page Routing** | Home, Explore, Movies, Movie Details, Watchlist, Profile, Settings — all SPA routes. |
| 🔐 **Mock Authentication** | Email-based demo login with auth guards and session persistence. |
| 🎨 **Responsive Layout** | Sidebar, top bar, and right rail adapt from mobile to ultrawide. Drawer navigation on small screens. |
| ⚡ **Smooth Animations** | Page transitions, card hover effects, and staggered reveals powered by Framer Motion. |
| 🪟 **Glassmorphism UI** | Backdrop blur, translucent panels, and layered gradients throughout. |
| 📱 **Mobile-First** | Touch-friendly, responsive from 320px to 4K displays. |
| 🇮🇷 **Persian RTL** | Native RTL layout with Vazirmatn font for beautiful Persian typography. |

---

## 🗂 Project Structure

```
LiteMovie/
├── public/
│   ├── favicon.svg              # App icon (lightning bolt)
│   └── posters/                 # Movie poster & backdrop images
├── src/
│   ├── auth/
│   │   ├── auth.ts              # Auth hook & demo user data
│   │   └── AuthContext.tsx       # React context provider
│   ├── components/
│   │   ├── Icon.tsx             # SVG icon system (18 icons)
│   │   ├── Skeleton.tsx         # Loading skeleton components
│   │   └── ThemeToggle.tsx      # Dark/light toggle button
│   ├── data/
│   │   ├── movies.ts            # Movie catalog (12 entries)
│   │   └── mock.ts              # Friends & continue-watching data
│   ├── hooks/
│   │   └── useLocalStorage.ts   # Generic localStorage hook
│   ├── layout/
│   │   └── AppShell.tsx         # Main layout: sidebar, topbar, drawers
│   ├── pages/
│   │   ├── HomePage.tsx         # Hero banner + continue watching
│   │   ├── ExplorePage.tsx      # Genre chips + trending + new releases
│   │   ├── MoviesPage.tsx       # Full catalog with search
│   │   ├── MovieDetailsPage.tsx # Single movie view + suggestions
│   │   ├── WatchlistPage.tsx    # Saved movies list
│   │   ├── ProfilePage.tsx      # User profile & preferences
│   │   ├── SettingsPage.tsx     # Theme mode toggle
│   │   └── LoginPage.tsx        # Auth screen
│   ├── router/
│   │   └── RequireAuth.tsx      # Protected route wrapper
│   ├── theme/
│   │   ├── ThemeContext.tsx      # Theme context provider
│   │   └── useTheme.ts          # Theme hook (dark/light + persist)
│   ├── App.tsx                  # Route definitions
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles + Tailwind imports
├── index.html                   # HTML shell
├── tailwind.config.ts           # Custom colors, shadows & dark mode
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript project references
├── package.json                 # Dependencies & scripts
├── LICENSE                      # MIT License
└── README.md                    # You are here
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or pnpm / yarn)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/realark4/LiteMovie.git
cd LiteMovie

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

The app will be available at **http://localhost:5173**.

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

## 🔑 Demo Login

The app ships with a pre-authenticated demo user:

| Field | Value |
|---|---|
| **Name** | مریم اشوی |
| **Email** | `maryam@example.com` |
| **Plan** | Premium |

Simply open the app — you're logged in by default. To test the login flow, click **خروج** (Logout) from the top bar.

---

## 🛠 Tech Stack

| Layer | Technology | Version |
|---|---|---|
| **UI Library** | React | 19.x |
| **Language** | TypeScript | 6.x |
| **Bundler** | Vite | 8.x |
| **Styling** | Tailwind CSS | 4.x |
| **Animation** | Framer Motion | 12.x |
| **Routing** | React Router | 7.x |
| **Font** | Vazirmatn | 5.x |
| **Linting** | ESLint | 10.x |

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

- [ ] Backend API integration (TMDB / custom)
- [ ] Real authentication (JWT / OAuth)
- [ ] Video player with streaming support
- [ ] User reviews & ratings
- [ ] Multilingual support (EN / FA)
- [ ] PWA support & offline mode
- [ ] Deployment to Vercel / Netlify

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

# Ming-Hsuan's Portfolio

A bilingual (中文 / English) portfolio. Each work opens its own detail page.

[Live Demo](https://daylilystudio.github.io)

## 🚀 Tech Stack

- **Framework**: [React 19](https://react.dev/) + TypeScript
- **Build**: [Vite 8](https://vite.dev/) (Rolldown) with [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react)
- **Routing**: [React Router 8](https://reactrouter.com/) (`/` and `/works/:slug`)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) (theme tokens in `src/index.css`)
- **Motion**: [three.js](https://threejs.org/) fluid shader background, [Motion](https://motion.dev/) for parallax, scroll reveals and hover effects
- **Database**: [Firebase 13](https://firebase.google.com/) Realtime Database for the guestbook
- **Deploy**: [gh-pages](https://github.com/tschaub/gh-pages) to GitHub Pages

## ✨ Key Features

- **Keyboard navigation**: ↓ → Space / PageDown go to the next section, ↑ ← go back, Home / End jump, Esc returns to the works list.
- **Work pages**: screenshots, key points, challenges and credits, plus interactive demos: a sign-in flow, an animated SSO sequence and architecture diagrams.
- **Bilingual**: toggle in the nav, or `?lang=en`.
- **Responsive**: no full-page scroll lock; desktop sections fill the screen, smaller screens follow the content. Hover-only details expand automatically on touch devices.
- **Reduced motion**: animations and the shader respect `prefers-reduced-motion`.
- **Not indexed**: every page carries `noindex, nofollow`, so search engines don't list the site.

## 🛠️ Getting Started

### Prerequisites

- Node.js 22.22 or later (see `.nvmrc`)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/daylilystudio/daylilystudio.github.io.git
   cd daylilystudio.github.io
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Copy `.env.example` to `.env` and fill in your Firebase settings. Without them the site still runs; the guestbook just shows an offline message.
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_DATABASE_URL=your_database_url
   VITE_FIREBASE_PROJECT_ID=your_project_id
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

### Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build to `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build, then push `dist/` to the `gh-pages` branch |

## 📦 Deployment

The site is hosted on GitHub Pages from the `gh-pages` branch:

```bash
npm run deploy
```

This runs `predeploy` (build) and then uses `gh-pages` to push the `dist` folder. Pushing to `main` alone does not update the live site.

GitHub Pages has no server-side routing, so `public/404.html` saves the requested path (for example `/works/crm`) and redirects to `/`, where `src/main.tsx` restores it.

## 📁 Project Structure

```text
src/
├── components/
│   ├── home/     # Hero, About, Experience, Skills, WorksGrid, Contact (guestbook)
│   ├── work/     # work page sections, sign-in demo, SSO sequence, architecture diagrams
│   └── …         # Nav, Footer, FluidBackground (three.js), Icon, shared UI
├── content/      # bilingual copy: home.ts (about, experience, skills) and works.ts (work pages)
├── lib/          # i18n and keyboard navigation hooks
├── pages/        # Home and WorkPage
├── firebase.ts   # Firebase initialization
├── index.css     # Tailwind theme and global styles
├── main.tsx      # Entry point
└── App.tsx       # Routes
public/
├── shots/        # work screenshots
├── img/          # logo, portrait and illustrations
├── works/        # older static projects (kept online, not listed)
└── 404.html      # GitHub Pages SPA fallback
vite.config.ts    # splits three.js, Firebase and React/Motion into separate chunks
```

## 📄 License

Copyright © 2026 [Ming Hsuan](https://github.com/daylilystudio)

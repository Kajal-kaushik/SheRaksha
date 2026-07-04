# 🛡️ SheRaksha — React + Tailwind CSS
### *Our Raksha is Your Suraksha*

![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=for-the-badge&logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwindcss)

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:3000
```

---

## 📦 Build for Production

```bash
npm run build
# Output goes to /dist folder
```

---

## 🌐 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts — done!
```

---

## 📁 Project Structure

```
SheRaksha/
├── public/
│   └── assets/
│       └── hero.png           ← Hero illustration
├── src/
│   ├── main.jsx               ← Entry point
│   ├── App.jsx                ← Root with providers + routing
│   ├── index.css              ← Tailwind + global styles
│   ├── components/
│   │   ├── Navbar.jsx         ← Navigation bar
│   │   ├── AlertPanel.jsx     ← Live alerts dropdown
│   │   ├── LoginModal.jsx     ← Auth modal
│   │   └── Footer.jsx         ← Site footer
│   ├── pages/
│   │   ├── Home.jsx           ← Landing page
│   │   ├── MapPage.jsx        ← Live safety map
│   │   ├── ReportPage.jsx     ← Incident reporting
│   │   ├── SchemesPage.jsx    ← Govt schemes
│   │   └── Dashboard.jsx      ← User dashboard
│   ├── context/
│   │   ├── ToastContext.jsx   ← Global toast notifications
│   │   └── AlertContext.jsx   ← Real-time safety alerts
│   ├── hooks/
│   │   └── useSafetyMap.js    ← Map utilities + safety scoring
│   └── data/
│       └── schemes.js         ← Fallback schemes data
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Framework | React 18 |
| Build Tool | Vite 5 |
| Styling | Tailwind CSS 3 |
| Maps | Leaflet.js + react-leaflet |
| Routing | Leaflet Routing Machine + OSRM |
| Geocoding | Nominatim (free) |
| AI Schemes | Anthropic Claude API |
| State | React Context API |

---

**Made by Kajal Kaushik** · B.Tech CSE Final Year Project

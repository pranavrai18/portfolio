# Portfolio — Pranav

A modern, responsive portfolio website built with **React + Vite**.

## ✨ Features

- 🎨 Dark/Light mode with glassmorphism design
- ✍️ Typing effect in hero section
- 🎯 Smooth scroll navigation with active section highlighting
- 📊 Animated skill progress bars
- 🔍 Project filtering by category
- 📱 Fully responsive (mobile-first)
- 🌟 Particle canvas background
- 📈 Scroll progress indicator
- 📬 Contact form with validation

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📦 Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder.

## 🌐 Deploy

### GitHub Pages
1. Install `gh-pages`: `npm install --save-dev gh-pages`
2. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
3. Run `npm run build && npm run deploy`

### Netlify
1. Push to GitHub
2. Connect your repo on [netlify.com](https://netlify.com)
3. Set build command to `npm run build` and publish directory to `dist`

### Vercel
1. Push to GitHub
2. Import your repo on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — just click Deploy

## 🛠 Customization

Edit **`src/data/portfolioData.js`** to update all content (name, projects, skills, education, etc.).

## 📁 Project Structure

```
src/
├── components/       # React components for each section
├── data/             # Centralized portfolio content
├── hooks/            # Custom React hooks
├── assets/           # Profile image
├── App.jsx           # Root component
├── App.css           # All component styles
└── index.css         # Design tokens & CSS reset
```

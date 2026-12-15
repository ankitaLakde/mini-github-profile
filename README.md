# ⚡ Mini GitHub Profile — React

A sleek, dark-themed **GitHub profile viewer** built with **React 19 + Vite**.
Search any GitHub username and instantly see their profile, stats, top languages and most-starred repositories in a modern UI with yellow accents.

## ✨ Features

- 🔍 **Search any user**: live data from the public GitHub REST API
- 👤 **Profile card**: avatar, name, bio, company, location, website and join date
- 📊 **Stats**: followers, following, public repos and total stars
- 🧬 **Top languages**: a language breakdown bar with percentages
- ⭐ **Top repositories**: the 6 most-starred repos, with language, stars and forks
- 🌙 **Dark + yellow theme**: glowing avatar, hover lift, fade-in and a loading spinner
- 📱 **Responsive**: works on desktop and mobile
- 🧹 **Minimal code**: one component and plain CSS, with no UI libraries

## 🛠️ Tech Stack

| Tool | Purpose |
| --- | --- |
| React 19 | UI with `useState` + `useEffect` |
| Vite | Dev server & build |
| GitHub REST API | Profile & repository data |
| Plain CSS | Custom properties, grid and animations |

## 🚀 Getting Started

npm install
npm run dev

## 📁 Structure

src/
├── App.jsx    # fetching logic + UI
├── App.css    # component styles
├── index.css  # theme variables (dark + yellow)
└── main.jsx   # entry point

## 💡 What I learned

- Fetching data in parallel with `Promise.all`
- Cancelling stale requests with `AbortController` in `useEffect` cleanup
- Handling loading and error states
- Deriving data such as total stars and language share with `reduce`


If you already created the repo **with** a README ticked, tell me and I'll handle it so the push still works. Otherwise reply **"created"** once the empty repo exists, and I'll push.

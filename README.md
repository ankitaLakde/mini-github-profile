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

```bash
npm install
npm run dev
```

Open the URL Vite prints and search for a username.

## 📁 Structure

```
src/
├── App.jsx    # fetching logic + UI
├── App.css    # component styles
├── index.css  # theme variables (dark + yellow)
└── main.jsx   # entry point
```

## 💡 What I learned

- Fetching data in parallel with `Promise.all`
- Cancelling stale requests with `AbortController` in `useEffect` cleanup
- Handling loading and error states
- Deriving data such as total stars and language share with `reduce`

> Note: without a token, the GitHub API allows 60 requests per hour per IP.

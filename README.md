# Yashodeep Joshi — Full Stack MERN Portfolio

[![Portfolio CI](https://github.com/Yashodeepj7/react-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Yashodeepj7/react-portfolio/actions/workflows/ci.yml)

Personal developer portfolio and full-stack content management monorepo built with the **MERN stack**, **Vite**, and **Three.js**.

**Live Site:** [yashodeep-portfolio.vercel.app](https://yashodeep-portfolio.vercel.app/)

---

## Repository Structure

| Directory | Purpose | Tech Stack |
| :--- | :--- | :--- |
| [`react_portfolio/`](./react_portfolio) | Public portfolio website with interactive 3D mascot | React 18, Vite 6, Three.js, React-Bootstrap, Framer Motion, GSAP, Lenis |
| [`backend/`](./backend) | REST API for projects, certifications, contacts & auth | Node.js, Express, MongoDB (Mongoose), Cloudinary, JWT |
| [`project/`](./project) | Admin dashboard for managing portfolio items | React 19, React Router, Recharts, Bootstrap |

---

## Key Features

- **Interactive 3D Developer Mascot:** Lazy-loaded Three.js scene (`developer.glb`) with separate desktop scroll-driven (`ScrollMascot3D`) and mobile (`MobileMascot3D`) experiences.
- **Dynamic Portfolio & Certifications:** Projects and verified credentials fetched from the Express + MongoDB backend with session caching and cold-start retry handling.
- **Contact Form:** Direct inquiry submission stored via the backend API.
- **SEO & Accessibility:** Semantic landmarks (`<header>`, `<main>`, `<footer>`), Open Graph & Twitter metadata, JSON-LD `Person` + `WebSite` structured data, `robots.txt`, `sitemap.xml`, and accessible tech-stack labels.

---

## Local Development

### 1. Public Frontend (`react_portfolio`)

```bash
cd react_portfolio
npm install
npm run dev
```

Available scripts:
- `npm run dev` — Start the Vite development server
- `npm run lint` — Run ESLint checks
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build locally

Optional environment variable (`react_portfolio/.env`):
- `VITE_BACKEND_URL` — Override the default backend API URL

### 2. Backend API (`backend`)

```bash
cd backend
npm install
node App.js
```

Runs on port `8000` by default and connects to MongoDB via `MONGO_URI` in `backend/.env`.

### 3. Admin Dashboard (`project`)

```bash
cd project
npm install
npm start
```

---

## Author

- **Yashodeep Joshi** — Full Stack MERN Developer
- GitHub: [@Yashodeepj7](https://github.com/Yashodeepj7)
- LinkedIn: [yashodeep-joshi-ba9295244](https://www.linkedin.com/in/yashodeep-joshi-ba9295244/)

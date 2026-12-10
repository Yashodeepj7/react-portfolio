# Portfolio Frontend (`react_portfolio`)

Public-facing portfolio web application for **Yashodeep Joshi**, built with **React 18**, **Vite 6**, and **Three.js**.

## Stack

- **UI & Layout:** React 18, React-Bootstrap, Bootstrap 5, React Icons
- **3D & Motion:** Three.js (`public/models/developer.glb`), Framer Motion, GSAP, Lenis
- **Data Fetching:** Axios with in-memory list caching (`src/hooks/useFetchList.js`)

## Scripts

```bash
npm install
npm run dev      # Start Vite dev server
npm run lint     # Run ESLint
npm run build    # Create production build in dist/
npm run preview  # Preview production build
```

## Configuration

API endpoints are configured in `src/config/api.js` and optionally overridden with `VITE_BACKEND_URL`.

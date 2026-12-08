/**
 * Public backend API base URL. Falls back to the deployed Render service so
 * production builds work even when host environment variables are omitted.
 */
export const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || "https://react-portfolio-8w23.onrender.com"
).replace(/\/+$/, "");

/**
 * Public backend API base URL. Falls back to the deployed Render service so
 * production builds work even when host environment variables are omitted.
 */
export const BACKEND_URL = (
  import.meta.env.VITE_BACKEND_URL || "https://react-portfolio-8w23.onrender.com"
).replace(/\/+$/, "");

export const RESUME_URL =
  "https://drive.google.com/file/d/1WFlX3Sl4UB3_lUvJdnTZI-B1Ge2s-A-I/view?usp=sharing";

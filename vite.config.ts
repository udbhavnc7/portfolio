import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The GitHub Pages build runs as `vite build --mode pages` and reads .env.pages:
// base /portfolio/ (the project site's subpath) and VITE_STATIC_HOSTING, which
// tells the contribution graph to skip the /api function Pages cannot run.
// Every other build — dev, Vercel, a bare dist/ — stays at the root.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: env.VITE_BASE || "/",
    plugins: [react(), tailwindcss()],
    server: { host: "127.0.0.1", port: 5173 },
  };
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Tudo que começa com /api é repassado ao backend Python (evita problema de CORS)
  server: { proxy: { "/api": "http://localhost:8000" } },
});

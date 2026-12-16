import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Pure static frontend: courses are fetched at runtime from public/courses/*.json.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
});

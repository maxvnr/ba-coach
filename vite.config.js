import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Pure static frontend: the question bank is imported from data/ba_questions.json at build time.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/golden-chip/",
  plugins: [react(), tailwindcss()],
  // El alias "@/..." de tsconfig.json, sin plugin (viene en Vite 8).
  resolve: { tsconfigPaths: true },
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Adds Tailwind v4 compilation natively to Vite
  ],
  server: {
    host: true, // This automatically exposes the project to your local network every time
    port: 5173, // You can lock down your preferred port number here
  },
});

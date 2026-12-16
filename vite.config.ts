import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  base: "/Portfolio/",
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api/leetcode": {
        target: "https://leetcode-api-pied.vercel.app",
        changeOrigin: true,
        rewrite: () => "/user/MADHAVSHARMA_2007",
      },
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})

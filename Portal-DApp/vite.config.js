import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path, { dirname } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve:{
    alias:{
      "@":path.resolve(__dirname,"src"),
    },
  },
  server:{
    headers:{
      "content-security-policy":
      "Script-src 'self' 'unsafe-eval' 'unsafe-inline';"
    }
  }
}); 

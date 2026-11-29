import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset links relative, so the build works on any static host
// (Vercel, Netlify, GitHub Pages in a sub-folder, …).
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })

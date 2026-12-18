import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// base './' supaya bisa jalan di GitHub Pages (subfolder repo) maupun hosting biasa
export default defineConfig({ plugins: [react()], base: './' })

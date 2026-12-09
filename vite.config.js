import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://My-3d-Portfolio/
export default defineConfig({
  base: '/My-3d-Portfolio/',
  plugins: [react()],
  assetsInclude: ['**/*.glb'],
})

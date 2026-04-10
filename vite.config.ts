import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/cc_xai_game/',
  plugins: [react()],
})

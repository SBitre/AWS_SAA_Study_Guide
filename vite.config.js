import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/AWS_SAA_Study_Guide/', // must match your repo name exactly
})
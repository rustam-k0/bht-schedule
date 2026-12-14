import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Two pages: the planner (index.html) and the standalone exam trainer (trainer.html).
export default defineConfig({
  plugins: [react()],
  build: { rollupOptions: { input: { main: 'index.html', trainer: 'trainer.html' } } },
})

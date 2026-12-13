import { defineConfig } from 'vite'

export default defineConfig({
  envPrefix: 'REACT_APP_',
  server: { port: 3000 },
  build: { outDir: 'build' },
})

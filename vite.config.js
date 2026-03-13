import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: {
        main: './index.html',
        about: './about.html',
        services: './services.html',
        contact: './contact.html',
        'case-studies': './case-studies.html'
      }
    }
  },
  server: {
    port: 3000,
    open: true,
    historyApiFallback: true
  }
})

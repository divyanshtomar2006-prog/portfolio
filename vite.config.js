
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-vendor',
              test: /node_modules[\\/]three[\\/]/,
              priority: 20,
              maxSize: 400 * 1024,
            },
            {
              name: 'react-three-vendor',
              test: /node_modules[\\/]@react-three[\\/]/,
              priority: 15,
            },
          ],
        },
      },
    },
  },
})

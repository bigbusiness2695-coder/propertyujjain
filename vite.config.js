import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Enable minification optimizations
    minify: 'esbuild',
    // Target modern browsers for smaller output
    target: 'es2020',
    // Code splitting — break the monolith into smaller chunks
    rollupOptions: {
      output: {
        manualChunks: {
          // React core - High priority cache
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          // Helmet (SEO) - Load async
          'seo': ['react-helmet-async'],
          // Lucide icons - Load async
          'icons': ['lucide-react'],
          // Animation library - Defer loading
          'animations': ['framer-motion'],
        },
        // Consistent chunk naming for caching
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      },
    },
    // Warn at 500KB (tighter budget)
    chunkSizeWarningLimit: 500,
    // Generate source maps for debugging production issues
    sourcemap: false,
    // CSS code splitting for better bandwidth
    cssCodeSplit: true,
    // Compress assets fully
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
  // Optimize dependencies
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom', 'react-helmet-async', 'lucide-react'],
    // Only load these on page load, others lazy load
    exclude: ['framer-motion'],
  },
  // Serve optimizations for dev
  server: {
    port: 5173,
    open: false,
    // Middleware to serve SPA routes
    middlewareMode: false,
    // Enable compression in dev
    compression: 'gzip',
  },
})

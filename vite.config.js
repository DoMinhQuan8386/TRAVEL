import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use "/src/style/variable" as *;
          @use "/src/style/mixins" as *;
        `
      }
    },
    modules: {
      localsConvention: 'dashes'
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
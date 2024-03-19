// vite.config.ts
import { resolve } from 'path';
import { defineConfig } from 'file:///D:/it%20development/RS-School/adastra97-JSFE2023Q4/rss-puzzle/node_modules/vite/dist/node/index.js';
import tsconfigPaths from 'file:///D:/it%20development/RS-School/adastra97-JSFE2023Q4/rss-puzzle/node_modules/vite-tsconfig-paths/dist/index.mjs';
var __vite_injected_original_dirname = 'D:\\it development\\RS-School\\adastra97-JSFE2023Q4\\rss-puzzle';
var vite_config_default = defineConfig({
  base: './',
  plugins: [tsconfigPaths()],
  build: {
    sourcemap: true,
    // enable production source maps
    rollupOptions: {
      input: {
        main: resolve(__vite_injected_original_dirname, 'index.html'),
      },
      output: {
        assetFileNames: (assetInfo) => {
          let extType = assetInfo?.name?.split('.').at(-1);
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
            extType = 'img';
          }
          return `${extType}/[name]-[hash][extname]`;
        },
        chunkFileNames: 'js/[name]-[hash].js',
        entryFileNames: 'js/[name]-[hash].js',
      },
    },
  },
  css: {
    devSourcemap: true,
    // enable CSS source maps during development
  },
});
export { vite_config_default as default };
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxpdCBkZXZlbG9wbWVudFxcXFxSUy1TY2hvb2xcXFxcYWRhc3RyYTk3LUpTRkUyMDIzUTRcXFxccnNzLXB1enpsZVwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcaXQgZGV2ZWxvcG1lbnRcXFxcUlMtU2Nob29sXFxcXGFkYXN0cmE5Ny1KU0ZFMjAyM1E0XFxcXHJzcy1wdXp6bGVcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L2l0JTIwZGV2ZWxvcG1lbnQvUlMtU2Nob29sL2FkYXN0cmE5Ny1KU0ZFMjAyM1E0L3Jzcy1wdXp6bGUvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyByZXNvbHZlIH0gZnJvbSAncGF0aCc7XG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJztcbmltcG9ydCB0c2NvbmZpZ1BhdGhzIGZyb20gJ3ZpdGUtdHNjb25maWctcGF0aHMnO1xuXG5leHBvcnQgZGVmYXVsdCBkZWZpbmVDb25maWcoe1xuICBiYXNlOiAnLi8nLFxuICBwbHVnaW5zOiBbdHNjb25maWdQYXRocygpXSxcbiAgYnVpbGQ6IHtcbiAgICBzb3VyY2VtYXA6IHRydWUsIC8vIGVuYWJsZSBwcm9kdWN0aW9uIHNvdXJjZSBtYXBzXG4gICAgcm9sbHVwT3B0aW9uczoge1xuICAgICAgaW5wdXQ6IHtcbiAgICAgICAgbWFpbjogcmVzb2x2ZShfX2Rpcm5hbWUsICdpbmRleC5odG1sJyksXG4gICAgICB9LFxuICAgICAgb3V0cHV0OiB7XG4gICAgICAgIGFzc2V0RmlsZU5hbWVzOiAoYXNzZXRJbmZvKSA9PiB7XG4gICAgICAgICAgbGV0IGV4dFR5cGUgPSBhc3NldEluZm8/Lm5hbWU/LnNwbGl0KCcuJykuYXQoLTEpO1xuICAgICAgICAgIGlmICgvcG5nfGpwZT9nfHN2Z3xnaWZ8dGlmZnxibXB8aWNvL2kudGVzdChleHRUeXBlISkpIHtcbiAgICAgICAgICAgIGV4dFR5cGUgPSAnaW1nJztcbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIGAke2V4dFR5cGV9L1tuYW1lXS1baGFzaF1bZXh0bmFtZV1gO1xuICAgICAgICB9LFxuICAgICAgICBjaHVua0ZpbGVOYW1lczogJ2pzL1tuYW1lXS1baGFzaF0uanMnLFxuICAgICAgICBlbnRyeUZpbGVOYW1lczogJ2pzL1tuYW1lXS1baGFzaF0uanMnLFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICBjc3M6IHtcbiAgICBkZXZTb3VyY2VtYXA6IHRydWUsIC8vIGVuYWJsZSBDU1Mgc291cmNlIG1hcHMgZHVyaW5nIGRldmVsb3BtZW50XG4gIH0sXG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBK1csU0FBUyxlQUFlO0FBQ3ZZLFNBQVMsb0JBQW9CO0FBQzdCLE9BQU8sbUJBQW1CO0FBRjFCLElBQU0sbUNBQW1DO0FBSXpDLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLE1BQU07QUFBQSxFQUNOLFNBQVMsQ0FBQyxjQUFjLENBQUM7QUFBQSxFQUN6QixPQUFPO0FBQUEsSUFDTCxXQUFXO0FBQUE7QUFBQSxJQUNYLGVBQWU7QUFBQSxNQUNiLE9BQU87QUFBQSxRQUNMLE1BQU0sUUFBUSxrQ0FBVyxZQUFZO0FBQUEsTUFDdkM7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLGdCQUFnQixDQUFDLGNBQWM7QUFDN0IsY0FBSSxVQUFVLFdBQVcsTUFBTSxNQUFNLEdBQUcsRUFBRSxHQUFHLEVBQUU7QUFDL0MsY0FBSSxrQ0FBa0MsS0FBSyxPQUFRLEdBQUc7QUFDcEQsc0JBQVU7QUFBQSxVQUNaO0FBQ0EsaUJBQU8sR0FBRyxPQUFPO0FBQUEsUUFDbkI7QUFBQSxRQUNBLGdCQUFnQjtBQUFBLFFBQ2hCLGdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFBQSxFQUNBLEtBQUs7QUFBQSxJQUNILGNBQWM7QUFBQTtBQUFBLEVBQ2hCO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K

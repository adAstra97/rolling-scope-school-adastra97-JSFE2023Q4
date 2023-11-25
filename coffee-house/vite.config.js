import { resolve } from 'path';
import { defineConfig } from "vite";

export default defineConfig({
   base: './',
   build: {
     sourcemap: true, // enable production source maps
      rollupOptions: {
      input: {
         home: resolve(__dirname, 'index.html'),
         menu: resolve(__dirname, 'menu.html'),
      },
      output: {
         assetFileNames: (assetInfo) => {
            let extType = assetInfo.name.split('.').at(-1);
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
     devSourcemap: true // enable CSS source maps during development
   }
});